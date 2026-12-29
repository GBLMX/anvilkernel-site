export const SITE = {
  name: "Anvil",
  url: "https://anvilkernel.com",
  repo: "https://github.com/GBLMX/Anvil",
  releaseUrl: "https://github.com/GBLMX/Anvil/releases/tag/v0.8.0",
  releaseBase: "https://github.com/GBLMX/Anvil/releases/download/v0.8.0",
  version: "0.8.0",
  phase: "0.9.x 开发周期",
  status: "v0.8.0 已发布 · Linux x86_64 签名构建",
  versionLabel: "v0.8.0 已发布 · 0.9.x 周期进行中",
  description:
    "Anvil 是 Linux 优先的终端编辑器：选择优先的 Rust 内核、按会话隔离的 Go 策略网关，以及能力受限的沙箱插件宿主。",
};

export const NAV = [
  { href: "/install", label: "安装" },
  { href: "/docs", label: "文档" },
  { href: "/releases", label: "发布" },
  { href: "/plugins", label: "插件" },
  { href: "/#architecture", label: "架构" },
];

export const repoDoc = (path: string) => `${SITE.repo}/blob/main/${path}`;

export const RELEASES = [
  {
    version: "0.8.0",
    label: "当前公开版本 · 2026-12-08",
    state: "current",
    detail:
      "首个带离线硬件密钥签名、SBOM 与 GitHub 构建来源证明的正式发布：Linux x86_64 tarball 与六个伴随二进制齐全，生命周期安装/升级/卸载 smoke 已验证。",
  },
  {
    version: "0.9.x",
    label: "活跃开发周期 · timebox 至 2027-02-02",
    state: "cycle",
    detail:
      "ADR-0102 LSP 日常闭环、ADR-0103 单会话交互调试（DAP）与 ADR-0104 命名任务/本地 Git 工作流已合入主线（Unreleased），色板视觉面与工具目录已落地。在 timebox 与发布门槛通过前不创建 0.9.0 tag。",
  },
  {
    version: "1.0",
    label: "目标：Linux 日常主力版",
    state: "planned",
    detail:
      "按 ADR-0089 的 M/U 成熟度记分卡验收：编辑核心、LSP 主路径、Git 与性能达到目标等级；不承诺具体日期，也不追逐 GUI 或功能数量 parity。",
  },
];
