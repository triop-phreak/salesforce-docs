---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b741fba751b9812f96184d43b9e54b0f68a2bf36da7ac7dfaaf2ede7139a1862
title: 嘗試從錯誤的 IP 位址兌換票證
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd9a853b8ba118214f1500531e64cb754d1dfd6e93b80d9471533fa8f7bd9eb1
description: Resolve ticket redemption issues from the wrong IP address.
---
[跳至主要內容](#main-content)

# 嘗試從錯誤的 IP 位址兌換票證

為受信任的驗證設定 Tableau Server 後，可能會遇到兌換票證的問題。

當 Tableau Server 設定為強制執行用戶端 IP 位址匹配時，可能會出現此問題。由於在兌換票證時預設不考慮用戶端 Web 瀏覽器 IP 位址，因此請確保在 POST 請求中傳送到 Tableau Server 的用戶端 Web 瀏覽器 IP 地址與瀏覽器嘗試檢索內嵌檢視時的 IP 位址相同。

例如，在受信任的驗證圖中，如果[步驟 3 中的 POST 請求](https://help.tableau.com/v0.0/server-linux/zh-tw/trusted_auth.htm)傳送參數 `client_ip=74.125.19.147`，則[步驟 5 中的 GET 請求](https://help.tableau.com/v0.0/server-linux/zh-tw/trusted_auth.htm)必須來自同一 IP 位址。

有關詳細資訊，請參閱[可選：設定用戶端 IP 相符](https://help.tableau.com/v0.0/server-linux/zh-tw/trusted_auth_optional.htm)，以瞭解如何設定 Tableau Server 以強制執行用戶端 IP 位址匹配。