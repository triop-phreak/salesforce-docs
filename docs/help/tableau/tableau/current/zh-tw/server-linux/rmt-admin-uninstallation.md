---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2190e86af8a86c292215a6f10bc84a2ea30bb4a8d0d94bc75991149070ed7413
title: 解除安裝 Resource Monitoring Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87725d26b10f22815baea6247c14ab0e4ca4c02e6548cd1d88eb97fa2556d9dd
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 解除安裝 Resource Monitoring Tool

有兩種主要的「解除安裝」方案 Resource Monitoring Tool 支援：

- **解除安裝Resource Monitoring Tool：**Resource Monitoring Tool 可以使用移除執行命令的電腦上每個 Tableau Resource Monitoring Tool 服務的 `remove` 命令來解除安裝。這也會移除資料和 Resource Monitoring Tool 使用者帳號和分組，但會保留設定檔、記錄和備份檔，將它們移至 `/opt/tableau/tabrmt/data` 資料夾下的臨時目錄中。
- **完全移除 Resource Monitoring Tool：**如果想要從電腦上完全移除 Resource Monitoring Tool，可以使用 Tableau 提供的指令碼，以移除 Resource Monitoring Tool 和所有相關的檔案。_這將移除所有資料和 Resource Monitoring Tool 元件，因此，只要在確信要將電腦重設為 Tableau 之前的狀態時，才應執行此操作。_如果技術支援部門在排查安裝問題時建議執行此步驟，您可能需要這樣做。在不先解除安裝任何版本的情況下，完全移除 Resource Monitoring Tool。指令碼將卸載在電腦上找到的所有現有版本。如果已經卸載了現有版本，而現在想要完全移除 Tableau，您可能會發現指令碼在一個臨時位置執行此操作。

## 使用 `remove` 解除安裝 Resource Monitoring Tool：

- 如果是類似 RHEL 的版本，包括 CentOS：

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- 對於 Ubuntu 發行版：

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## 使用 `tableau-rmt-obliterate` 指令碼完全移除 Resource Monitoring Tool：

若在使用 `remove` 命令解除安裝時遇到問題，則可以使用完全移除指令碼從電腦中移除所有安裝檔。預設情況下，完全移除指令碼位於 RMT 伺服器電腦上的 `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` 和代理程式電腦上的 `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate`。

如果已經嘗試使用 `remove` 命令解除安裝 Resource Monitoring Tool，完全移除指令碼自動複製到：`/var/tmp/tableau-rmt-obliterate`

執行指令碼的資訊如下所述：

1. 作為根使用者，在 RMT 伺服器機器上執行以下命令，以完全解除安裝 RMT 伺服器：
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. 作為根使用者，在每個代理程式電腦上執行以下命令，以完全解除安裝代理程式：
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

可以，使用以下參數強制移除所有檔案，包括記錄檔和備份：

`-y`

必要。

會從此電腦中移除 Resource Monitoring Tool。必須指定三次 (`-y-y-y`) 才能確認。

`-m`

需要以解除安裝 RMT 伺服器。

移除 RMT 伺服器。

`-a`

需要以解除安裝代理程式時需要。

會移除 Resource Monitoring Tool 代理程式（若已安裝）。。

`-k`

可選。

不會將備份複製到 `logs-temp` 目錄。

`-g`

可選。

不會將記錄檔複製到 `logs-temp` 目錄。

## 誰可以執行此動作

如要解除安裝 Resource Monitoring Tool，您必須具備以下所有條件：

- 在您安裝 Resource Monitoring Tool 的電腦上有管理員權限。
- Tableau Server 管理員站台角色。
- Resource Monitoring Tool 管理員帳戶。