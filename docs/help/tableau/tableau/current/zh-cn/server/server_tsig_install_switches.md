---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75493779996bcc167a8328c73db71750d43ca9d58a05cd7425a7164446f2a765
title: Tableau Server 独立网关的安装开关和属性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server_tsig_install_switches.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server_tsig_install_switches.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7f543d3c7c8eea2b670bc5bdce1f0ee69784fc255960e8d08d394207d136f4f
description: Reference for install switches and properties for Independent Gateway.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Server 独立网关的安装开关和属性

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>开关</td><td>描述</td><td>注释</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>运行安装程序来安装、修复或卸载 Tableau Server 独立网关，使用 <code>/layout</code> 开关则会指定目录中创建安装包的完整本地副本。</p></td><td>默认值为进行安装，并显示 UI 和所有提示。如果在全新安装时未指定目录，则使用 <code>C:\Program Files\Tableau\Tableau Server\ independentgateway</code>。如果 TSIG 已安装，安装程序将使用与当前安装相同的位置。</td></tr><tr><td><code>/passive</code></td><td><p>运行安装程序并显示最少的 UI，并且不显示提示。</p></td><td></td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>以无人参与的完全无提示模式运行安装程序。不会显示任何 UI 或提示。</p></td><td><p class="note"><b>注意：</b>使用 <code>/silent</code> 或 <code>/quiet</code>，不要两者都使用。</p></td></tr><tr><td><code>/norestart</code></td><td><p>运行安装程序而不重新启动 Windows，即使必须重新启动也是如此。</p></td><td><p class="note"><strong>注意：</strong>在某些极少数情况下，即使使用此选项，也无法抑制重新启动。当跳过较低版本系统的重新启动时（例如，在安装其他软件期间），很可能出现这种情况。</p></td></tr><tr><td><code>/log "&lt;drive&gt;\&lt;path&gt;\&lt;log-file&gt;.&lt;ext&gt;"</code></td><td>将信息记录到指定的文件和路径。</td><td><p>将此开关与路径和日志文件名一起使用，使日志在在安装完成后可用。</p><p>如果此开关与日志文件名一起使用，但不与路径一起使用，则日志文件将写入临时位置并在安装结束时删除。</p><p>如果使用此开关但未指定日志文件名，则系统将忽略该开关并将文件写入 <code>%TEMP%</code>。</p><p>如果未使用此开关，则日志文件将写入 <code>%TEMP%</code>。</p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 30%;"><col><col></colgroup><tbody><tr><td>属性</td><td>描述</td><td>注释</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>接受最终用户许可协议 (EULA)。对于初始节点和附加节点上的无提示和被动安装为必需。1=True，接受 EULA，0=false，不接受 EULA。</td><td><p>如果使用 <code>/passive</code>、<code>/silent</code> 或 <code>/quiet</code> 时未包括此属性，则安装程序将无法以无提示形式运行。</p><p>如果包含此属性但设置为 0，安装程序将失败</p></td></tr><tr><td><code>DATADIR="&lt;path\to\data\directory&gt;"</code></td><td>可选。TSIG 软件配置和数据的存储位置。如果未提供数据目录路径，并且 TSIG 安装到默认位置（未指定 INSTALLDIR），则使用默认数据目录：<code>C:\ProgramData\Tableau\Tableau Server</code>。如果未提供数据目录路径，并且指定了 INSTALLDIR，则 DATADIR 也会设置为 INSTALLDIR 位置。</td><td>示例：<code>DATADIR="D:\TableauServerData"</code></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td><code>HKPORT="&lt;port&gt;"</code></td><td>侦听来自 Tableau Server 群集的整理请求的端口。<p>默认值为 <code>21319</code>。</p></td><td>&nbsp;</td></tr><tr><td><code>HKPROTOCOL="&lt;protocol&gt;"</code></td><td>整理请求协议。<p>选项包括 <code>http</code> 或 <code>https</code>。默认值为 <code>http</code>。</p></td><td>&nbsp;</td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>安装到指定的非默认安装位置。</td><td>指定用于安装服务器的位置。如果未使用，则 Tableau Server 独立网关将安装到 <code>C:\Program Files\Tableau\Tableau Server\independentgateway
</code><p>示例：<code>&lt;Setup file&gt; /silent INSTALLDIR="D:\Tableau\Tableau Server\independentgateway"
					</code></p></td></tr><tr><td><code>INSTANCEID="&lt;computer_identifier&gt;"</code></td><td>此 TSIG 实例的唯一标识符。<p>默认值为“%COMPUTERNAME%”。</p></td><td>&nbsp;</td></tr><tr><td><p><code>PORT="&lt;port&gt;"</code></p></td><td>侦听外部请求的端口。<p>默认值为“80”。</p></td><td>&nbsp;</td></tr><tr><td><code>PROTOCOL="&lt;protocol&gt;"</code></td><td>外部请求的协议。选项包括 <code>http</code> 或 <code>https</code>。默认值为 <code>http</code>。</td><td>&nbsp;</td></tr><tr><td><code>TSCLUSTER="&lt;nodes&gt;"</code></td><td>可从中接收 TSIG 整理请求的 Tableau Server 节点的网络位置。<p>这些都是具有集群控制器或管理代理的节点，因此包括集群中的所有节点。</p><p>这是必需的。此选项没有默认值。</p></td><td>必须是 Apache httpd mod_authz_host“Require”指令 ( <a href="https://httpd.apache.org/docs/2.4/mod/mod_authz_host.html" target="_blank">https://httpd.apache.org/docs/2.4/mod/mod_authz_host.html</a> ) 可接受的形式之一。<p>示例：<code> "ip 192.1.168.0/24"</code>, <code>"host ts.example.org"</code>。</p><p>如果有嵌入的空格，请使用引号。</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>