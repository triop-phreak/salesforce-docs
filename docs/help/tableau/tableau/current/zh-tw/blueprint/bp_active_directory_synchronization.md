---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69fb37611af9b6e7fc69f9f49ee1c03e020f6eff715d4d6b4abe4b48ed32dc7a
title: 使用者佈建和群組同步
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0b2c5c02066c58dd8ffa6d5a55bbdd4bbb239de17a20529c538c8b0283246c4
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[跳至主要內容](#main-content)

# 使用者佈建和群組同步

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

## Tableau Server

如果使用 Active Directory 驗證，則應使用伺服器「設定」頁面的「一般」索引標籤定期同步全部 Active Directory 群組。如果您在 Linux 上執行 Tableau Server，則系統會使用 LDAP 識別身分存放區配置和管理外部目錄通訊。在使用者和群組同步的背景下，使用 LDAP 身分存放區配置的 Tableau Server 相當於 Active Directory。Tableau Server 中的 Active Directory 同步功能可以與正確配置的 LDAP 目錄解決方案緊密配合 ([Windows](https://help.tableau.com/current/server/zh-tw/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/groups_globalsync.htm))。

## Tableau Cloud

您可以使用您的身分提供者 (IdP) 自動在 Tableau Cloud 中新增或移除使用者，或是在群組中新增或移除成員。Tableau Cloud IdP 使用者管理功能使用跨網域身分管理系統 (SCIM) 標準，這是將使用者身分資訊交換作業加以自動化的開放標準。SCIM 目前支援 Okta 和 OneLogin IdP。如需詳細資訊，請參閱[透過外部身分提供程式自動化使用者佈建和群組同步](https://help.tableau.com/current/online/zh-tw/scim_config_online.htm)。