// 重新生成 index.json。每次给某个插件发完新版（已经推送到 GitHub）后跑一次：node update.mjs
// 版本、标题、图标都从旁边各插件文件夹的 git 记录里读，不用手写。
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'

const HERE = import.meta.dirname, OWNER = 'https://github.com/WindLessRuotian/'
const PLUGINS = [['startup-screen', 'look'], ['star-widget', 'fun'], ['holo-ui', 'look']]
const TYPES = { '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' }

const plugins = PLUGINS.map(([folder, category]) => {
  const git = (...args) => execFileSync('git', ['-C', join(HERE, '..', folder), ...args], { encoding: 'utf8', maxBuffer: 1 << 26 }).trim()
  // 只认已经推送的提交；同一个版本号有几次提交时，用最后一次
  git('fetch', '-q', 'origin')
  const versions = new Map()
  for (const line of git('log', '--format=%H %ct', 'origin/main').split('\n')) {
    const [commit, time] = line.split(' '), manifest = JSON.parse(git('show', `${commit}:package.json`))
    if (!versions.has(manifest.version)) versions.set(manifest.version, { version: manifest.version, publishTimestamp: Number(time), source: { type: 'git', url: OWNER + 'st3llari-' + folder, commit }, engines: { st3llari: manifest.engines.st3llari } })
  }
  const at = file => git('show', `origin/main:${file}`), manifest = JSON.parse(at('package.json')), zh = JSON.parse(at('locale/zh.json')).meta, en = JSON.parse(at('locale/en.json')).meta
  // 清单里的图标不能超过 32 KB，太大的在 icons 文件夹里另放一张小的
  const small = join(HERE, 'icons', folder + '.png'), type = existsSync(small) ? '.png' : extname(manifest.icon)
  const icon = existsSync(small) ? readFileSync(small) : Buffer.from(at(manifest.icon.replace('./', '')))
  if (icon.length > 24000) throw new Error(`${folder} 的图标太大（${icon.length} 字节），请在 icons 里放一张小的`)
  return { name: manifest.name, title: { en: en.title, zh: zh.title }, description: { en: en.description, zh: zh.description }, icon: `data:${TYPES[type]};base64,${icon.toString('base64')}`, author: 'WindLessRuotian', homepage: OWNER + 'st3llari-' + folder, repository: { url: OWNER + 'st3llari-' + folder }, metadata: { category }, versions: [...versions.values()] }
})
const index = {
  format: 1, title: { en: 'St3llari plugins by WindLessRuotian', zh: 'WindLessRuotian 的群星插件' }, description: { en: 'Startup animation, star widget and holographic UI.', zh: '开屏动画、群星小挂件、全息界面。' },
  metadata: { categories: { look: { title: { en: 'Look', zh: '外观' } }, fun: { title: { en: 'Fun', zh: '好玩' } } } }, plugins,
}
writeFileSync(join(HERE, 'index.json'), JSON.stringify(index, null, 2) + '\n')
for (const one of plugins) console.log(one.title.zh, one.versions.map(({ version, source }) => `${version} ${source.commit.slice(0, 7)}`).join('，'))
