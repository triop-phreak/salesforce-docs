---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d0313d9e45fa355e20893b6652ce9f63a02651f867673be9aff509d65b10aaa
title: Tableau Content Migration Tool 設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-settings.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c0b75ffd677b9419eeef22daef7a11047bea120dafb717f98785897bc20932e
description: View and update Content Migration Tool settings, including logs and diagnostics.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Content Migration Tool 設定

Tableau Content Migration Tool 預設設定適用於大部分的情況，但是您可以視需要或是在與 Tableau 支援人員合作且他們要求您進行變更時加以變更。

若要檢視或更新 Content Migration Tool 設定：

1. 開啟 Content Migration Tool。
2. 按一下 Help > Settings。設定對話方塊開啟：
    
    ![設定視窗的進階索引標籤，顯示內容管理工具的進階選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-settings.png)  
    
    Diagnostics—按一下 Open Log Folder 以開啟記錄位置。您可以在此檢視記錄，並在需要傳送給 Tableau 時加以壓縮。有關詳情，請參閱 [Tableau Content Migration Tool 記錄檔](https://help.tableau.com/current/server-linux/zh-tw/cmt-logfiles.htm)。
    
    如果您與支援人員合作，而且他們要求您在記錄檔中加入網路追蹤，請選取 Enable Network Tracing。此設定將套用直到您清除選項或重新啟動 Content Migration Tool 為止。
    
    Security—安裝時會自動產生加密金鑰。如果您變更加密金鑰，則任何使用先前金鑰建立之內嵌密碼的移轉計劃就無法開啟。如果您有多個 Tableau Content Migration Tool 安裝且想要共用移轉計劃，就必須確定每個工具執行個體所使用的加密金鑰都相同。
    
    Migration Scripts— 預設情況下，執行包含移轉指令碼或可執行檔的移轉計劃時會顯示警告。其他使用者可以編輯這些檔案，因此可在執行移轉之前驗證它們是否安全。開啟和關閉此設定還將更新對主控台執行器的警告喜好設定。有關詳情，請參閱[使用 Tableau Content Migration Tool 控制台執行器](https://help.tableau.com/current/server-linux/zh-tw/cmt-deployment_console_runner.htm)。
    
    Tuning—在大部分情況下，您可以將這些設定保留為預設值。如果您與支援人員合作，他們可能會要求您變更這些設定。
    
    Temporary Files—若要變更預設，請選取暫存檔案的位置。這是移轉期間複製內容所在的位置。如果預設位置沒有足夠空間可以暫時保留移轉內容，您可能會想要變更此設定。
    
    Networking—選取 Allow Legacy HTTPS Connections 可讓您連線至執行舊版 HTTPS 組態（例如 SSL v3）的 Tableau Server 安裝。不建議使用此選項。

## 誰可以執行此動作

通常，以上列出的工作只能在安裝 Content Migration Tool 的電腦上由具有管理員存取權的使用者來完成。