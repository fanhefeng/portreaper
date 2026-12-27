/* Portreaper website translations. */
window.I18N = {
  zh: {
    "film.launchTitle": "发布短片",
    "film.demoTitle": "产品演示",
    "film.play": "播放",
    "film.pause": "暂停",
    "film.seek": "播放进度",
    "film.mute": "静音",
    "film.captions": "英文字幕",
    "film.fullscreen": "全屏",
    "film.exitFullscreen": "退出全屏",
    "film.unavailable": "暂时无法播放。",
    "film.openFile": "打开视频文件",
    "film.english": "英语 · 英文字幕",
    "film.close": "关闭",
    "meta.title": "Portreaper · 收割端口上的僵尸进程",
    "meta.description":
      "Portreaper —— 一个 macOS / Windows 桌面托盘工具，找出占用 TCP 端口的进程，精准识别并清扫孤儿 dev-server 僵尸进程。",
    "a11y.skip": "跳到主要内容",
    "a11y.nav": "主导航",
    "a11y.installTabs": "安装平台",
    "nav.features": "功能",
    "nav.install": "安装",
    "nav.github": "GitHub",
    "hero.allReleases": "查看全部版本",
    "features.title": "看清进程，再决定是否终止。",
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
    "hero.title": "谁占用了 <span>3000 端口？</span>",
    "hero.lead": "找到仍在监听的开发进程，看清是谁启动了它，再释放端口。",
    "hero.download": "下载 Portreaper",
    "dl.win": "实验版 · .exe",
    "film.watchLaunch": "观看早期发布短片",
    "film.watchDemo": "观看产品演示",
    "hero.screenAlt":
      "Portreaper 新版界面，使用模拟进程展示可清理、待核查、正常监听与展开的判定证据。",
    "hero.previewCaption": "新版界面预览 · 编译后的应用界面（示例进程），短片录制于早期版本。",
    "features.sourceTitle": "追溯启动来源",
    "features.sourceBody": "从端口找到进程，查看父进程与启动链，识别终端关闭后仍在运行的服务。",
    "features.cleanupTitle": "有选择地清理",
    "features.cleanupBody":
      "清楚区分可清理与待核查进程。批量确认后重新核对原有进程身份和清理条件，绝不自动增加目标。",
    "features.verifyTitle": "确认端口已释放",
    "features.verifyBody":
      "发送终止信号后再次检查。最新扫描失败时明确标记旧数据，刷新后再决定下一步。",
    "features.cli":
      '想在终端里使用？<a href="https://github.com/fanhefeng/portreaper/releases/latest" rel="noopener">Portreaper CLI</a> 使用同一套识别规则和收藏名单。',
  },
  en: {
    "film.launchTitle": "Launch film",
    "film.demoTitle": "Product demo",
    "film.play": "Play",
    "film.pause": "Pause",
    "film.seek": "Seek",
    "film.mute": "Mute audio",
    "film.captions": "English captions",
    "film.fullscreen": "Full screen",
    "film.exitFullscreen": "Exit full screen",
    "film.unavailable": "Playback is unavailable.",
    "film.openFile": "Open video file",
    "film.english": "English audio · CC",
    "film.close": "Close",
    "meta.title": "Portreaper · Reap zombie processes off your ports",
    "meta.description":
      "Portreaper — a macOS / Windows desktop tray app that finds processes holding TCP ports and precisely identifies and reaps orphaned dev-server zombies.",
    "a11y.skip": "Skip to main content",
    "a11y.nav": "primary",
    "a11y.installTabs": "install platforms",
    "nav.features": "Features",
    "nav.install": "Install",
    "nav.github": "GitHub",
    "hero.allReleases": "All releases",
    "features.title": "Know what you’re stopping.",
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
    "hero.title": "What’s using <span>port 3000?</span>",
    "hero.lead":
      "Find the dev server holding a port, trace its launcher, and stop the right process.",
    "hero.download": "Download Portreaper",
    "dl.win": "Experimental · .exe",
    "film.watchLaunch": "Watch the original launch film",
    "film.watchDemo": "Watch product demo",
    "hero.screenAlt":
      "Portreaper redesigned interface showing eligible, review-only and healthy example processes with expanded evidence",
    "hero.previewCaption":
      "New interface preview · compiled app UI with example processes. Films show earlier versions.",
    "features.sourceTitle": "Trace the launcher",
    "features.sourceBody":
      "Follow a port to its process and parent. See which server stayed behind after the terminal closed.",
    "features.cleanupTitle": "Choose what to clean up",
    "features.cleanupBody":
      "Separate eligible processes from rows requiring review. After batch confirmation, original identities and eligibility are rechecked; new targets are never silently added.",
    "features.verifyTitle": "Verify the stop",
    "features.verifyBody":
      "Check again after signaling. A failed latest scan clearly marks previous results; refresh before deciding what to do next.",
    "features.cli":
      'Prefer the terminal? <a href="https://github.com/fanhefeng/portreaper/releases/latest" rel="noopener">Portreaper CLI</a> uses the same detection engine and whitelist.',
  },
};
