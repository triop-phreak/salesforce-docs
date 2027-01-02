---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d34ee638d3a98a09456f0cebb8fef1be5508e706337167768bf1d73cbd5aeb6c
title: 升级后清理
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8069d70469873217d055bce4fe13898dcf48ea8d471bdbc43d14a12f32ddf66
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[跳转到主要内容](#main-content)

# 升级后清理

如[Tableau Server 升级的工作方式](https://help.tableau.com/current/server/zh-cn/server-upgrade-how-upgrade-works.htm)中所述，Tableau Server 升级过程会将新版本与您的现有版本并排安装。既然升级完成并经过验证，您就可以移除旧版本的 Tableau Server 以释放磁盘空间。这是一个可选步骤。

## 卸载以前的版本

若要卸载 Tableau Server 的某个版本，请执行以下操作：

1. 打开控制面板，单击“卸载程序”，并找到要卸载的版本。
    
    确保选择要卸载的正确版本：
    
    - 卸载以前版本的 Tableau Server 不会影响正在运行的版本，而只会从这些以前的版本中移除不必要的文件。
    - **不要**卸载当前正在运行的版本。卸载正在运行的当前 Tableau Server 版本会停止服务器并移除特定于服务器的文件和文件夹，但可能会保留某些元素。卸载操作不会创建存储库数据的备份。
2. 在选择了 Tableau Server 版本的情况下，单击“卸载”。

## 从 `\packages` 目录中删除“Tableau Server”文件夹

升级之后，您将在 \\packages 文件夹中看到多个版本的 Tableau Server 文件夹。升级成功完成后，可以删除与从中升级的较旧版本相关的文件夹。可通过文件夹名称中的版本代码来识别这些版本。例如， `scripts.<version_code>`。有关版本代码的详细信息，请参见[查看服务器版本](https://help.tableau.com/current/server/zh-cn/version_server_view.htm)。