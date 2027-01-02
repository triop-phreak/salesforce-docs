---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12e7327305797254a259a595dea4fa9f8278aa3f593b61f239ebc8b55b55e780
title: 設定 SSL
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c9ce1b5eb8023b248b2b05367b92308f85d62d1a96e70ddfc867f428df450be
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# 設定 SSL

也可以設定安全通訊端層 (SSL) 加密，將 Tableau Desktop 與 Prep Builder 連線到使用 SSL 的伺服器。需要確保在安裝 Tableau Desktop 與 Prep 的電腦中安裝所需根憑證。

**重要資訊。**Tableau 將從 OpenSSL 3.1.0 升級至 OpenSSL 3.4.0。此變更將於 2025 年 6 月 25 日生效，適用於 Tableau Cloud 以及 Tableau Desktop 與 Prep 的版本 2025.2.0。Tableau Server 將於版本 2025.3 開始使用 OpenSSL 3.4.0。此變更很重要，因為 OpenSSL 3.4.0 預設為 2 級安全，並需要 2048 位或更長的密錀。Tableau 建議採用此密錀長度已有多年，但如果您選擇使用 1 級安全，則需要產生並部署新的金輪組。如果已產生並使用至少 2048 位長的密錀，則無需採取任何動作。有關產生密錀的詳細資訊，請參閱 Tableau Server 說明中的[產生 SSL 密錀](https://help.tableau.com/current/server/zh-tw/ssl_cert_create.htm#generate-a-key)。

與 IT 部門或系統管理員合作來完成這些步驟。

有關如何將 Tableau Server 設定為使用 SSL 加密的資訊，請參閱[設定外部 SSL](https://help.tableau.com/current/server/zh-tw/ssl_config.htm)。

## 為 Tableau Desktop 與 Tableau Prep Builder 設定 SSL

**Windows**

1. 將憑證檔案 (.crt) 複製到執行 Tableau Desktop 或 Tableau Prep Builder 的電腦。
2. 按兩下憑證檔案，按一下「安裝憑證」，然後按一下**「下一步」**。
3. 選取「將所有的憑證都放入下列存放區」。
    
    瀏覽以選取「受信任的根憑證授權」，然後按一下「確定」\>「下一步」\>「完成」。
4. 驗證是否在 Tableau Server 中設定了 SSL 憑證連結檔案。
5. 等待憑證完成匯入，然後按一下「確定」。
6. 驗證 Windows 憑證存放區中是否沒有 Tableau Server CA 的重複憑證。
    
    1. 從「開始」功能表中，鍵入 `certmgr`，然後開啟「管理電腦憑證」。
    2. 巡覽到「受信任的根憑證授權」\>「憑證」。
    3. 如果有 Tableau Server 的重複憑證，請開啟每個憑證，並在「詳細資訊」索引標籤上檢查序號。
    4. 刪除序號與正確 Tableau Server 憑證不匹配的所有 Tableau Server 憑證。
    5. 為「中間憑證授權」\>「憑證」中的任何重複 Tableau Server 憑證執行步驟 3 和 4。

**Mac**

1. 驗證是否在 Tableau Server 中設定了 SSL 憑證連結檔案。
2. 將根憑證新增到電腦的金鑰鏈，確保憑證頒發機構受您的電腦信任。有關詳情，請前往 Apple 支援網站參閱[在 Mac 上使用「鑰匙圈存取」將憑證加入鑰匙圈](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac)。
    
    **免責聲明：**儘管我們盡最大努力確保外部網站的連結保持正確、最新並相關，但 Tableau 對於外部提供商所維護的頁面的準確性或新鮮度不擔負任何責任。請與外部網站聯絡來獲取其內容相關問題的答案。