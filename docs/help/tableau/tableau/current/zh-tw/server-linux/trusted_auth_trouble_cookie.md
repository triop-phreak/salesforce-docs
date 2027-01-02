---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12a89f54b3e12d0666ee4f27ea68161719b6bf0cd1ce5639917b383698b7b00e
title: 協力廠商 Cookie 錯誤
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2af02cc3cb9dd1fb2761aaeb45d69a8b7b3198d3fc93f61feab2032867ac776b
description: Resolve third-party and first-party cookie restriction errors.
---
[跳至主要內容](#main-content)

# Cookie 限制錯誤

使用者登入到 Tableau Server 時，會話 Cookie 會存儲到他們的本機瀏覽器中。Tableau Server 利用存儲的 Cookie 來保留透過驗證且可存取伺服器的已登入使用者。由於 Cookie 設定的網域或子域與瀏覽器位址欄中的網域或子網域相同，因此該 Cookie 被認定為第一方 Cookie。如果使用者瀏覽器設定為阻止第一方 Cookie，則它們將無法登入到 Tableau Server。

如果使用者透過內嵌檢視或在設定了受信任的驗證的環境中登入到 Tableau Server，則會發生同樣的情況：系統會存儲此 Cookie。但在這種情況下，瀏覽器會將此 Cookie 當做協力廠商 Cookie 來處理。這是由於 Cookie 設定的網域與瀏覽器位址欄中顯示的網域不同。如果使用者 Web 瀏覽器設定為阻止協力廠商 Cookie，則此 Cookie 將無法透過 Tableau Server 所需的驗證。要避免出現這種情況，Web 瀏覽器必須設定為允許協力廠商 Cookie。