---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13146584b5b4fa5c213c10b680cbaa87a570726940e1353377d1b7a91d63ff1e
title: 複製 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server_clone.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server_clone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ede55832342a8b92fc1dbe23429b8908095a8da7f82f640363bfc8e2fbfd7d1a
description: Clone a Tableau Server deployment using the tsm settings clone command.
---
[跳至主要內容](#main-content)

# 複製 Tableau Server

從 Tableau Server 版本 2022.3 開始，可使用新的 tsm 命令建立設定和 Tableau Server 部署副本，並用它建立原始部署的精確副本。命令 `tsm settings clone` 可建立一組答案（以下稱「複製承載」），包括設定、祕密、組態和拓撲，其中包括正在使用的連接埠以及外部服務資訊。

## 安全注意事項

`tsm settings clone` 命令可產生一組答案（以下稱「複製承載」），其中包含由 Tableau Server 產生以及伺服器管理員在設定過程中提供的所有祕密，包括包含金鑰組和證書的金輪儲存區。確保複製承載和輸出位置的安全對於安全性極為重要。為達成這一點：

- 如果輸出目錄不存在，tsm 將建立該目錄，並限制執行 `tsm settings clone` 命令的使用者存取。
- 如果執行命令時輸出目錄存在，tsm 將確認它屬於執行該命令的使用者，並且權限僅限於該使用者。如果目錄沒有預期的權限，則會顯示一條消息：
    
    The output directory '<path/to/directory>' exists, but must be restricted to owner only.

## 複製承載的限制

- 要複製的 Tableau Server 版本必須與正在建立的版本相符。您無法使用舊版本的複製承載安裝新版本的伺服器。

## 使用 clone 命令建立 Tableau Server 副本

建立 Tableau Server 的複製到副本是一個多步驟處理序，兩個高層級步驟是：

1. 從要複製的 Tableau Server 安裝建立複製承載。
2. 使用複製承載安裝 Tableau Server 的第二個部署。您負責匹配兩個安裝的拓撲，新增其他節點以匹配原始部署。

### 建立複製承載

要為 Tableau Server 產生一組包含設定和拓撲設置的文件（複製承載），請使用`[tsm settings clone](https://help.tableau.com/current/server/zh-tw/cli_settings_tsm.htm#TSMSettingsClone)` 命令。該命令採用單一參數，即應儲存一組檔案的輸出目錄：

tsm settings clone --output-directory <output\_directory>

建立複製承載後後，即可在安裝配備與源安裝有相同設定和拓撲的 Tableau Server 新執行個體時使用。

### 使用複製承載建立 Tableau Server 副本

在 Windows 中安裝 Tableau Server 時，伺服器管理員應採取以下步驟：

1. 設定 `CLONE_ARTIFACT_DIR` 環境變數以指向複製承載位置。
2. 作為管理員執行 Tableau 伺服器安裝程式管理員。
    
    若您的拓撲包含其他節點，請勿初始化 Tableau Server。您需要在完成初始化 Tableau Server 前新增這些節點。
3. 可選：新增工作節點
    
    初始化 TSM 後（但在初始化 Tableau Server 前），如果原始拓撲有超過 1 個節點，管理員應新增其他節點。
    
    這應該按照新增節點的標準流程完成，即產生啟動程序檔案並在提供啟動程序檔案的工作節點中執行 initialize-tsm 指令碼。
    
    有關詳情，請參閱 [安裝和設定附加節點](https://help.tableau.com/current/server/zh-tw/install_additional_nodes.htm)。
4. 使用 TSM Web 介面或命令行介面初始化 Tableau Server：
    
    `tsm initialize`
5. 等待在所有節點中初始化 Tableau Server。