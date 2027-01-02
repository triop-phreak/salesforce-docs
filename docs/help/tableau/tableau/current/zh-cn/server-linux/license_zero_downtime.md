---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4429a31424956fd074ee00320af06e94b68cbd06a78dae132a4155c42d564a27
title: 零停机许可
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51c14443ae66c3bd229929371f12d126c6bd382decd62cc990930b15d64f1463
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[跳转到主要内容](#main-content)

# 零停机许可

使用 Tableau Server 版本 2021.1 中引入的零停机许可，您可以将大多数许可更改应用于 Tableau Server，而无需在许可结束日期、容量或安装的功能变化时重新启动。

## 何时应重新启动 Tableau Server？

当您应用不需要重新启动的许可更新时，Tableau Server 会显示以下消息：“Updated Licensing details are being applied across Server”（正在跨服务器应用更新的许可详细信息）。但是，在应用许可证更新时，在某些情况下需要重新启动 Tableau Server。举例来说，如果要激活或停用减少功能或更改允许的数据源连接的产品密钥，则需要在进行更改后重新启动 Tableau Server。当需要重新启动时， Tableau Server 将显示以下消息：“Restart Server to apply updated Licensing details”（重新启动服务器以应用更新的许可详细信息）。下表列出了许可证更改需要重新启动 Tableau Server 的时间。

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>许可证更改</th><th>需要重新启动？</th></tr><tr><td>延长许可证期限</td><td>否</td></tr><tr><td>增加或减少用户许可证容量</td><td>否</td></tr><tr><td>增加内核许可证容量</td><td>否</td></tr><tr><td>减少内核许可证容量</td><td>是</td></tr><tr><td>添加一个 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 或 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证</td><td>否</td></tr><tr><td>删除一个 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 或 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证</td><td>是</td></tr><tr><td>更改允许的数据源</td><td>是</td></tr><tr><td>产品密钥过期</td><td>是</td></tr></tbody></table>