---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32445eeaa273b5e202a5753ee94aa312b667a19ddfc180b7ef62b69894e16e7f
title: 新增專案影像
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfb20a929d1ee4989082593eddeab4379e0a955dfbcb248623b2fc1386877347
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[跳至主要內容](#main-content)

# 新增專案影像

若要協助區分您在 Tableau Server 上管理的專案（並幫助使用者找到專案），您可以新增在縮圖中顯示的影像。您的影像必須符合下列需求：

- 影像必須要能使用 HTTPS 通訊協定存取。不支援共用網路目錄和相關通訊協定（UNC、SMB、AFP、NFS 等）。Google Chrome 不支援專案影像的 HTTP 協定。
- 存取專案的所有使用者都必須至少擁有目標影像的「唯讀」權限。
- 影像必須是常見的 Internet 格式：.jpg、png 或 gif。

![自訂「探索」頁面，專案按照 IT、開發、客戶解決方案和統計排序。](/tableau/current/zh-tw/server-linux/zh-tw/Img/custom_projectimage.png)

## 設定專案影像

1. 登入到 Tableau Server 上的網站。在您具有存取權限的 \[最上層專案\] 清單中，選取或瀏覽至您要更新的專案。在此範例中，我們將新增影像至 \[統計資料\] 專案資料夾。
    
    如果您不確定在何處尋找子專案，請使用 \[探索\] 下拉式清單，然後選取 \[全部專案\]。
2. 按一下 \[詳細資料\] 圖示 (i) 開啟 \[專案詳細資料\] 對話方塊，然後按一下 \[編輯\]。
    
    ![專案詳細資訊頁面顯示擁有者、建立日期以及編輯、變更擁有者和刪除項目的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/custom_projectimage_2.png)
3. 在 \[關於\] 欄位中，您可以輸入專案描述（選用），例如「全球和美國統計資料」。在專案描述結尾處，使用以下語法新增影像的 URL：
    
    `!http://www.example.com/image.png!`
    
    ![專案詳細資訊頁面顯示全球和美國統計數據，以及專案詳細資訊和編輯選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/custom_projectimage_3.png)
    
    選取 \[顯示格式設定提示\] 以檢視可以如何設定說明文字的格式。
    
    **附註：**內嵌於專案描述的圖像無法調整大小或位置。建議的大小為（300 x 184 像素）。不為 300 x 184 像素的影像可能會拉長、縮短或裁剪，以符合縮圖的寬度。此外，必須將其新增至專案描述結尾並以 **!** （驚嘆號）結尾，否則將不會顯示為縮圖。
4. 按一下 \[Save\] （儲存）。
    
    ![自訂「探索」頁面，專案按照 IT、開發、客戶解決方案和統計排序。](/tableau/current/zh-tw/server-linux/zh-tw/Img/custom_projectimage_4.png)