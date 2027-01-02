---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 730d8146e8748521f0a80395aabfa18da427ed1032e5f0b6e36f6118ba173c67
title: 對 RMT Server 服務中斷進行疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 278590711315b4f5baa9b49c2b3b8346dadce2d95142d544912e24e9de636fed
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 對 RMT Server 服務中斷進行疑難排解

由於 RMT Server 會定期停止，您可能會遇到服務中斷的情形。這很可能是由於為 Resource Monitoring Tool 設定的服務帳戶不符合您的內部 IT 原則。許多 IT 部門採用自動化工具撤銷被視為不符合其標準帳戶的權限，這就是服務中斷的原因。

**臨時解決方案：** 執行 `rmtadmin start -master` 重新啟動 RMT Server。

**長期解決方案：** 可以將 Resource Monitoring Tool 設定為在符合您的內部管理原則的帳戶中執行（推薦），也可以與您的 IT 部門合作以獲得該原則的例外情況。

## 誰可以執行此動作

您必須是電腦上的管理員，且必須是 Resource Monitoring Tool 管理員，才能變更組態和資料庫。