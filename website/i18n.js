/* Portreaper site — i18n dictionary. zh default, en toggle. */
window.I18N = {
  zh: {
    "film.launch": "发布短片",
    "film.demo": "产品演示",
    "film.demoSummary": "查看占用 3000 端口的开发进程，检查启动来源，然后确认终止。",
    "film.english": "英语 · 英文字幕",
    "film.watch": "播放",
    "film.close": "关闭",
    "meta.title": "Portreaper · 收割端口上的僵尸进程",
    "meta.description":
      "Portreaper —— 一个 macOS / Windows 桌面托盘工具，找出占用 TCP 端口的进程，精准识别并清扫孤儿 dev-server 僵尸进程。",
    "a11y.skip": "跳到主要内容",
    // 读屏器读到的标签也要跟随界面语言 —— 只翻可见文字、留一堆英文（或写死中文的
    // "复制命令"）aria-label，等于对依赖读屏的用户根本没做这次切换（评审发现）
    "a11y.nav": "主导航",
    "a11y.platforms": "支持的平台",
    "a11y.installTabs": "安装平台",

    "nav.features": "功能",
    "nav.install": "安装",
    "nav.github": "GitHub",

    "hero.langBadge": "中 / EN",
    "hero.tagline": "收割端口上的僵尸进程。",
    "hero.sub":
      "找出谁在占用端口，看清是谁拉起的，然后一键终结那些父进程已死、却还赖在端口上的孤儿 dev-server。",
    "hero.allReleases": "查看全部版本",

    "dl.macArm": "Apple Silicon · .dmg",
    "dl.macIntel": "Intel · .dmg",
    "dl.experimental": "实验性",
    "dl.winDetail": "安装包 · .exe",

    "showcase.title": "应用界面",
    "mock.proc": "进程",
    "mock.ports": "端口",
    "mock.suspect": "疑似僵尸",
    "mock.fav": "已收藏",
    "mock.col.port": "端口",
    "mock.col.type": "类型",
    "mock.col.app": "App",
    "mock.col.launcher": "启动者",
    "mock.col.pid": "PID",
    "mock.col.action": "操作",
    "mock.cat.script": "脚本",
    "mock.reason.orphan": "孤儿 · PPID=1",
    "mock.kill": "Kill",

    "features.title": "不是又一个端口查看器",
    "features.lead":
      "核心价值是僵尸识别和启动链 —— 帮你分清「正在干活的进程」和「该被收割的孤魂」。",
    "feat.detect.title": "僵尸识别",
    "feat.detect.body":
      "置信度分层（confirmed / likely / possible）综合孤儿、孤儿链、会话失效等信号判定。连不占任何端口的孤儿 dev 进程（如 electron-vite 残留的 Electron 主进程）和同项目重复启动的 dev server 也逃不掉。launchd / Homebrew 后台服务自动豁免 —— 不误报正在服务的进程。",
    "feat.chain.title": "启动链",
    "feat.chain.body":
      "沿父进程链一路上溯，看清这个进程到底是谁拉起的：Terminal → zsh → npm → vite。一眼分辨「我自己开的」还是「不知哪来的孤儿」。",
    "feat.sweep.title": "一键清扫",
    "feat.sweep.body":
      "批量终止所有 Confirmed + Likely 的僵尸进程，一次释放占用的端口。白名单收藏的进程永远豁免，绝不被误杀。",
    "feat.verify.title": "终止后确认",
    "feat.verify.body":
      "<code>kill</code> 返回成功只代表信号发出去了。Portreaper 会持续复查目标是否真的消失（约 2.5 秒上限），没死就如实告诉你并就地给出强制终止入口 —— 而不是打个绿勾了事。macOS 上还多一层：被 Ctrl-Z 挂起的进程不会去<em>处理</em>温和终止信号，信号只是挂在待决队列里、而 <code>kill</code> 照样返回成功，所以这类进程会被标出「已暂停」，并在信号发出后立刻唤醒收尾。",
    "feat.cross.title": "跨平台",
    "feat.cross.body":
      "常驻 macOS 菜单栏与 Windows 系统托盘，关窗即隐藏、不打断工作流。界面中英双语，可疑进程数实时显示在托盘（macOS 菜单栏标题 / Windows 悬停提示）。",
    "feat.cli.title": "也有命令行版",
    "feat.cli.body":
      '每次发布都会附带 <code>portreaper-cli</code>（macOS arm64 / x64、Windows x64）—— 与桌面端共用同一个判定引擎和同一份收藏白名单：在终端里点的 ★，桌面端下一次扫描就认。默认打印可读表格，<code>--json</code> 供脚本消费。在 <a href="https://github.com/fanhefeng/portreaper/releases/latest" rel="noopener">Releases</a> 里下载。',

    "install.title": "安装与首次启动",
    "install.lead":
      "macOS 版本尚未经过 Developer ID 签名和公证。先核实来源与完整性，再判断系统警告。",
    "install.tab.mac": "macOS",
    "install.tab.win": "Windows",
    "install.mac.s1":
      '仅从本仓库的 <a href="https://github.com/fanhefeng/portreaper/releases/latest" rel="noopener">GitHub Releases</a> 下载，确认版本与 Mac 芯片架构；不要使用来源不明的镜像或安装包。',
    "install.mac.s2":
      "若发布资产提供 SHA-256 摘要，请与下载文件核对。摘要一致只能确认文件身份，不代表应用安全；无法确认来源或完整性时，停止并联系维护者。",
    "install.mac.s3":
      '「无法验证开发者／无法检查恶意软件」不等于「已损坏」。仅在核实来源并自行决定信任后，参考 <a href="https://support.apple.com/zh-cn/102445" rel="noopener">Apple 的安全打开指引</a>。单个应用的放行属于安全例外，不是安全认证。',
    "install.mac.s4":
      "若提示「<strong>已损坏、被修改或将损坏电脑</strong>」，请停止打开，重新从官方发布页下载；仍有警告时联系维护者。<strong>不要移除隔离属性或关闭 Gatekeeper 来规避。</strong>需要 Apple 验证版本的用户，请等待签名与公证版本。",
    "install.copy": "复制",
    "install.copyAria": "复制命令",
    "showcase.screenshotAlt": "Portreaper 主界面截图",
    "install.win.s1":
      "运行 <code>.exe</code> 安装包。若出现 SmartScreen 蓝屏，点击「更多信息 → 仍要运行」。",
    "install.win.s2":
      "杀毒软件可能误报 —— 本应用需要枚举并终止进程，这类行为容易被启发式引擎标记。可将其加入信任列表。",
    "install.win.expTitle": "实验性",
    "install.win.expBody":
      "Windows 版本目前仅经过 CI 编译与单元测试，尚未在多机型上充分验证。欢迎在 issue 区反馈问题。",

    "footer.repo": "GitHub 仓库",
    "footer.license": "MIT License © 2026 fhf",
    "footer.built": "Built with Tauri",

    "version.label": "最新版本",
    "copy.done": "已复制",
  },

  en: {
    "film.launch": "Launch film",
    "film.demo": "Product demo",
    "film.demoSummary":
      "See what holds port 3000, inspect its launcher, and confirm which process to stop.",
    "film.english": "English audio · CC",
    "film.watch": "Watch",
    "film.close": "Close",
    "meta.title": "Portreaper · Reap zombie processes off your ports",
    "meta.description":
      "Portreaper — a macOS / Windows desktop tray app that finds processes holding TCP ports and precisely identifies and reaps orphaned dev-server zombies.",
    "a11y.skip": "Skip to main content",
    "a11y.nav": "primary",
    "a11y.platforms": "supported platforms",
    "a11y.installTabs": "install platforms",

    "nav.features": "Features",
    "nav.install": "Install",
    "nav.github": "GitHub",

    "hero.langBadge": "中 / EN",
    "hero.tagline": "Reap the zombies squatting on your ports.",
    "hero.sub":
      "See who's holding a port, trace who launched it, then terminate the orphaned dev-servers whose parent shell died but are still squatting on the port.",
    "hero.allReleases": "All releases",

    "dl.macArm": "Apple Silicon · .dmg",
    "dl.macIntel": "Intel · .dmg",
    "dl.experimental": "Experimental",
    "dl.winDetail": "Installer · .exe",

    "showcase.title": "App interface",
    "mock.proc": "procs",
    "mock.ports": "ports",
    "mock.suspect": "suspects",
    "mock.fav": "starred",
    "mock.col.port": "Port",
    "mock.col.type": "Type",
    "mock.col.app": "App",
    "mock.col.launcher": "Launched by",
    "mock.col.pid": "PID",
    "mock.col.action": "Action",
    "mock.cat.script": "script",
    "mock.reason.orphan": "orphan · PPID=1",
    "mock.kill": "Kill",

    "features.title": "Not just another port viewer",
    "features.lead":
      "The point is zombie detection and the launcher chain — telling the processes doing real work apart from the orphans worth reaping.",
    "feat.detect.title": "Zombie detection",
    "feat.detect.body":
      "Tiered confidence (confirmed / likely / possible) combining orphan, orphan-chain and dead-session signals. Even port-less orphaned dev processes (like the Electron main process an electron-vite session leaves behind) and duplicate dev servers of the same project can't hide. launchd / Homebrew services are auto-exempted — no false alarms on processes that are actually serving.",
    "feat.chain.title": "Launcher chain",
    "feat.chain.body":
      "Walks the parent chain to show exactly who spawned a process: Terminal → zsh → npm → vite. Tell at a glance whether you started it or it's an orphan from nowhere.",
    "feat.sweep.title": "One-tap sweep",
    "feat.sweep.body":
      "Batch-terminate every Confirmed + Likely zombie and free their ports in one go. Starred whitelist entries are always exempt and never killed by mistake.",
    "feat.verify.title": "Verified termination",
    "feat.verify.body":
      "A successful <code>kill</code> only means the signal was delivered. Portreaper keeps re-checking whether the target actually disappeared (up to ~2.5s) and tells you honestly when it didn't, with force-kill right there — instead of painting a green checkmark. macOS adds one more layer: a process suspended with Ctrl-Z never <em>processes</em> a graceful signal — it just sits in the pending set while <code>kill</code> reports success — so it is flagged “stopped” and woken up right after the signal is sent.",
    "feat.cross.title": "Cross-platform",
    "feat.cross.body":
      "Lives in the macOS menu bar and the Windows system tray; closing the window just hides it, never interrupting your flow. Bilingual UI, with the suspect count live in the tray (menu-bar title on macOS, tooltip on Windows).",
    "feat.cli.title": "There's a CLI too",
    "feat.cli.body":
      'Every release also ships <code>portreaper-cli</code> (macOS arm64 / x64, Windows x64) — same detection engine and same starred whitelist as the desktop app: a ★ you add in the terminal is honored by the app\'s very next scan. Prints a readable table by default; <code>--json</code> for scripts. Grab it from the <a href="https://github.com/fanhefeng/portreaper/releases/latest" rel="noopener">Releases</a> page.',

    "install.title": "Install & first launch",
    "install.lead":
      "The macOS build is not Developer ID signed or notarized. Verify its source and integrity before interpreting a warning.",
    "install.tab.mac": "macOS",
    "install.tab.win": "Windows",
    "install.mac.s1":
      'Download only from this repository’s <a href="https://github.com/fanhefeng/portreaper/releases/latest" rel="noopener">GitHub Releases</a>. Confirm the version and Mac architecture; avoid unknown mirrors or installers.',
    "install.mac.s2":
      "Compare the download’s SHA-256 with the release asset digest when available. A match checks file identity, not safety. If its source or integrity cannot be verified, stop and contact the maintainer.",
    "install.mac.s3":
      'An unidentified-developer or notarization warning is not the same as “damaged.” Only after verifying the source and choosing to trust the app, consult <a href="https://support.apple.com/en-us/102445" rel="noopener">Apple’s safe-opening guidance</a>. A per-app exception is not a safety certification.',
    "install.mac.s4":
      "If macOS reports the app is <strong>damaged, modified, or will damage your computer</strong>, stop. Download a fresh official copy and contact the maintainer if the warning persists. <strong>Do not remove quarantine attributes or disable Gatekeeper.</strong> Wait for a signed, notarized release if you require Apple verification.",
    "install.copy": "Copy",
    "install.copyAria": "Copy command",
    "showcase.screenshotAlt": "Screenshot of the Portreaper main window",
    "install.win.s1":
      "Run the <code>.exe</code> installer. If SmartScreen appears, click “More info → Run anyway”.",
    "install.win.s2":
      "Antivirus may flag it — the app needs to enumerate and terminate processes, behavior that heuristic engines often flag. Add it to your trust list if needed.",
    "install.win.expTitle": "Experimental",
    "install.win.expBody":
      "The Windows build is so far only CI-compiled and unit-tested, not yet broadly validated across machines. Feedback in the issue tracker is welcome.",

    "footer.repo": "GitHub repo",
    "footer.license": "MIT License © 2026 fhf",
    "footer.built": "Built with Tauri",

    "version.label": "Latest",
    "copy.done": "Copied",
  },
};
