---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a84380b6d3858cd25d4f93b2a90e4f6638743f4543d08e0ee7aaa286fce0573c
title: Användarprovisionering och gruppsynkronisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a652a3c4826658b20d0c366a779bb0eb05eef6c5ccec80530cb55cfa53bab42c
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Hoppa till huvudinnehåll](#main-content)

# Användarprovisionering och gruppsynkronisering

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Om du använder Active Directory-autentisering ska du synkronisera alla Active Directory-grupper regelbundet från fliken Allmänt på sidan Inställningar för servern. Om du kör Tableau Server på Linux konfigureras och hanteras extern katalogkommunikation med ett LDAP-identitetsregister. När det gäller synkronisering av användare och grupper är Tableau Server konfigurerad med LDAP-identitetsregistret likvärdig med Active Directory. Funktioner för Active Directory-synkronisering i Tableau Server fungerar smidigt med korrekt konfigurerade LDAP-kataloglösningar ([Windows](https://help.tableau.com/current/server/sv-se/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/groups_globalsync.htm)).

## Tableau Cloud

Du kan automatisera tillägg eller borttagning av användare till/från Tableau Cloud eller tillägg eller borttagning av medlemmar till/från grupper med hjälp av din identitetsleverantör (IdP). Tableau Cloud IdP-användarhantering använder SCIM-standarden (System for Cross-domain Identity Management), som är en öppen standard för att automatisera utbytet av information om användaridentitet. Okta och OneLogin IdP:er har för närvarande stöd för SCIM. Mer information finns i [Automatisera användaretablering och gruppsynkronisering via en extern identitetsprovider](https://help.tableau.com/current/online/sv-se/scim_config_online.htm).