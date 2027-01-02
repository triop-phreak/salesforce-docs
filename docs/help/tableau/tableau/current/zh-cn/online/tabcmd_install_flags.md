---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5aa54d55f5b112e4e146b8f4d4afcfa21288351c9c12e168ccf8eb98f29c036d
title: tabcmd 的安装开关和属性 (Windows)
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/zh-cn/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78b7349954d3bc82e2b65082f40098e9ae00eb716baa8d1f867fbd2fe29f3f3e
description: Reference for install switches and properties for tabcmd on Windows.
---
[跳转到主要内容](#main-content)

# tabcmd 的安装开关和属性 (Windows)

**重要信息：**在 2024 年 8 月到 2025 年 3 月之间，Tableau Cloud 站点已迁移到 Salesforce 的 [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1)。迁移的结果是，不再支持 tabcmd 1.0。尽快计划迁移到 tabcmd 2.0，以确保您不会受到影响。此次停用不会影响 Tableau Server。

**注意：**在大多数情况下，您必须将 tabcmd 命令行实用程序 2.0 (tabcmd 2.0) 与 Tableau Cloud 结合使用。Tabcmd 2.0 可从 [Tableau tabcmd](https://tableau.github.io/tabcmd) 获取。这个新版本允许您在 MacOS :和 Linux 上运行 tabcmd 命令、使用个人访问令牌 (PAT) 进行身份验证，并允许您符合多重身份验证标准。版本 2.0 构建在基于 Python 的 Tableau Server 客户端 (TSC) 中可用的公共端点之上。

通过 Windows 上的命令行安装 Tableau Server 命令行实用程序 (tabcmd) 版本 2019.4.0 或更高版本时，可以使用以下开关。

**注意：**对于 Tabcmd 安装程序的 Linux 版本，没有等效的开关。

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>开关</td><td>描述</td><td>注释</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>运行安装程序来安装、修复或卸载 tabcmd，使用 <code>/layout</code> 则会指定目录中创建安装包的完整本地副本。</p></td><td>默认值为进行安装，并显示 UI 和所有提示。如果在全新安装时未指定目录，则使用 <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>。</td></tr><tr><td><code>/passive</code></td><td><p>运行安装程序并显示最少的 UI，并且不显示提示。</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>以无人参与的完全无提示模式运行安装程序。不会显示任何 UI 或提示。</p></td><td><p class="note"><b>注意：</b>使用 <code>/silent</code> 或 <code>/quiet</code>，不要两者都使用。</p></td></tr><tr><td><code>/norestart</code></td><td><p>运行安装程序而不重新启动 Windows，即使必须重新启动也是如此。</p></td><td><p class="note"><strong>注意：</strong>在某些极少数情况下，即使使用此选项，也无法抑制重新启动。当跳过较低版本系统的重新启动时（例如，在安装其他软件期间），很可能出现这种情况。</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>将信息记录到指定的文件和路径。</p><p>默认情况下，系统使用命名约定 <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code> 在用户的 <code>%TEMP%</code> 文件夹中创建日志文件。</p></td><td><p>如果未指定文件位置，则将日志文件写入用户的 TEMP 文件夹 (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>)。安装之后，检查此日志文件来查找错误。</p><p>示例：<code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>属性</td><td>描述</td><td>注释</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>接受最终用户许可协议 (EULA)。对于无提示和被动安装为必需。1 = 接受 EULA，0 = 不接受 EULA。</td><td><p>如果使用 <code>/passive</code>、<code>/silent</code> 或 <code>/quiet</code> 时未包括此属性，则安装程序将无法以无提示形式运行。</p><p>如果包含此属性但设置为 0，安装程序将失败</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>将 tabcmd 安装到指定的非默认安装位置。</td><td><p>指定用于安装 tabcmd 的位置。如果未使用，则 tabcmd 将安装到 <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>示例：<code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>