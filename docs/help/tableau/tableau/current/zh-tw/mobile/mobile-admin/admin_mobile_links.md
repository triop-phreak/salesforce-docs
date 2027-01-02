---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a8ce3d366207274df4ff605147cfdff168906d47e57d394b2c211e96099f4a0
title: 控制 Tableau Mobile 的深層連結
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55bdd4a80f7a8948a363062017a87061ef55d775a1c893a8232f9cb40d78f019
description: 若啟用深層連結，則檢視和指標連結會在 Tableau Mobile 中開啟。當使用者選取這些類型的內容的連結時，連結會直接在應用程式中開啟，或在網頁瀏覽器中開啟，然後自動重新導向至應用程式。
---
[跳至主要內容](#main-content)

# 控制 Tableau Mobile 的深層連結

若啟用深層連結，則檢視和指標連結會在 Tableau Mobile 中開啟。當使用者選取這些類型的內容的連結時，連結會直接在應用程式中開啟，或在網頁瀏覽器中開啟，然後自動重新導向至應用程式。

請注意，雖然指向檢視（工作簿中的單個儀表板或工作表）的連結在 Tableau Mobile 中開啟，但指向整個工作簿或專案的連結不會在應用程式中開啟。有關 Tableau 中內容類型的概觀，請參閱[瀏覽您的 Tableau 站台](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm)。

## 停用 Tableau Mobile 的深層連結

預設情況下，深層連結為啟用狀態。若停用深層連結，則連結會在網頁瀏覽器中開啟，而不是在 Tableau Mobile 中開啟。

若要停用深層連結，請在 Tableau Services Manager 的命令列介面中輸入下列命令：

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

有關詳情，請參閱 [tsm configuration set 選項](https://help.tableau.com/current/server/zh-tw/cli_configuration-set_tsm.htm#mobile_link)。

## 深層連結行為的差異

當使用者嘗試在 Tableau Mobile 中開啟檢視或指標連結時，該行為取決於︰

- 所連結 Tableau 的版本
- 使用的行動裝置類型
- 連結來源：

- 從瀏覽器的網址列複製  
    或
- 由訂閱、通知或共用對話方塊產生。有關這些功能的詳細资讯，請參閱[建立檢視或工作簿訂閱](https://help.tableau.com/current/pro/desktop/zh-tw/subscribe_user.htm)、[傳送資料驅動通知](https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm)或[共用 Web 內容](https://help.tableau.com/current/pro/desktop/zh-tw/shareworkbooks.htm)。

**附註︰**內容連結（非檢視和指標連結）會在瀏覽器中開啟，而不是在 Tableau Mobile 中開啟。

<table class="table--plain"><thead><tr><th>Tableau 版本</th><th>裝置</th><th>行為</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>訂閱或通知傳送的檢視連結或從共用對話方塊複製或傳送的連結會直接在應用程式中開啟。<p>複製自網址列的檢視連結會在瀏覽器中開啟，然後重新導向至應用程式。</p><p>應用程式中開啟的任何來源的指標連結。</p></td></tr><tr><td>iOS</td><td>來自訂閱、警示或共用的連結會直接在應用程式中開啟。<p>複製自網址列的連結會直接在適用於 iOS 13 及更高版本的應用程式中開啟。對於 iOS 12 及更早版本，連結會在瀏覽器中開啟，然後重新導向至應用程式。</p></td></tr><tr><td>Tableau Server</td><td>Android 與 iOS</td><td>來自訂閱、警示或共用的連結與複製自網址列的連結均會在瀏覽器中開啟，然後重新導向至應用程式。</td></tr></tbody></table>