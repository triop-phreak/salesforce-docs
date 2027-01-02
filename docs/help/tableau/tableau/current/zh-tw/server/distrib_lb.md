---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0194159be21c58957afe2c7930f713d4bde3a852bb5ecdd5e303cf3df63d9daf
title: 新增負載平衡器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/distrib_lb.md
canonical_url: https://help.tableau.com/current/server/zh-tw/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0623a458c8b6e9f96f4c127a6dbf848095cb9f0db9462a65d9f52ece76e4fdb9
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[跳至主要內容](#main-content)

# 新增負載平衡器

可以透過在多個節點上執行閘道並設定負載平衡器在閘道之間指派請求，從而提高 Tableau Server 的可靠性。與可以處於主動或被動狀態的存放庫處理序不同，所有閘道處理序都必須處於主動狀態。如果叢集中的一個閘道變得不可用，負載平衡器將停止向其傳送請求。您選取的負載平衡器演算法決定閘道路由用戶端請求的方式。

- **Kerberos：**如果您將使用 Kerberos 驗證，則在將 Tableau Server 設定為使用 Kerberos 之前，您必須先針對負載平衡器設定 Tableau Server。有關詳情，請參閱[設定 Kerberos](https://help.tableau.com/current/server/zh-tw/config_kerberos.htm)。
    
    負載平衡器不支援 Microsoft SSPI 驗證。
- **已測試負載平衡器**：具有多個閘道的 Tableau Server 叢集已使用 Apache 和 F5 負載平衡器進行了測試。
    
    如果使用 Apache 負載平衡器並且建立自訂管理檢視，則需要直接連線到 Tableau Server 存放庫。不能透過負載平衡器進行連線。
- **Tableau Server URL**：當負載平衡器位於 Tableau Server 叢集前端時，Tableau Server 使用者所存取的 URL 將屬於負載平衡器而不是初始 Tableau Server 節點。
- **單一負載平衡器端點**：您必須針對單一 URL 端點設定負載平衡器。您不能將不同的端點主機設定為重新導向相同的 Tableau Server 部署。設定 Tableau Server 時，單一外部網址會在 `gateway.public.host` 中定義，如[為 Tableau Server 設定 Proxy 與負載平衡器](https://help.tableau.com/current/server/zh-tw/proxy.htm) 中所述。
- **受信任的主機設定**：Tableau Server 必須將執行負載平衡器的電腦識別為受信任的主機，如[為 Tableau Server 設定 Proxy 與負載平衡器](https://help.tableau.com/current/server/zh-tw/proxy.htm) 中所述。

## 設定 Tableau Server 以使用負載平衡器

用於識別 Tableau Server 負載平衡器的設定與用於識別反向 Proxy 伺服器的設定相同。如果 Tableau Server 叢集需要代理伺服器和負載平衡器，那麼二者都必須使用 `gateway.public.host` 中定義的單一外部 URL，並且必須在 `gateway.trusted` 和 `gateway.trusted_hosts` 中指定所有代理伺服器和負載平衡器。請參閱[為 Tableau Server 設定 Proxy 與負載平衡器](https://help.tableau.com/current/server/zh-tw/proxy.htm)。