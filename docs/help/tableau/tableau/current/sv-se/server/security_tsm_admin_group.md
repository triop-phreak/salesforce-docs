---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be64cdf7dea861a01ad1fd7a14afc68d52f7dee4bb40e1e75d07681fba49cfb2
title: Konfigurera en anpassad TSM-administrationsgrupp
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server/sv-se/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5b4ac65b55357f75b38fa2e9976818c178eaf1fc3debae760439022e5e7ba64
description: Configure a custom TSM administration group on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera en anpassad TSM-administrationsgrupp

Det här ämnet beskriver hur en anpassad TSM-administrationsgrupp konfigureras.

Som standard måste användarkontot som används för TSM-administrationen vara medlem i Administratörsgruppen på datorn som kör Tableau Server. Inom vissa organisationer kräver säkerhetspolicyer åtskillnad mellan administrativa roller. I dessa scenarier är standardkonfigurationen för TSM-administrationen inte tillåten.

Du kan konfigurera Tableau Server till att använda en slumpmässig grupp som en anpassad TSM-administrationsgrupp. När den väl har konfigurerats kan alla användare, som är medlemmar i den anpassade gruppen, administrera TSM.

Användare i standardgruppen Administratörer i Windows har fortfarande fullständig åtkomst till TSM.

## Steg 1: Skapa den nya gruppen

En lokal Windows-grupp eller en grupp i Active Directory kan skapas. Vi rekommenderar att en grupp med standardinställningar skapas. Tillämpa eller ta inte bort behörigheter från standardgruppen som har skapats av Windows.

**Obs!** Standardnamnet på TSM-gruppen är `tsmadmin`. Om du skapar Windows-gruppen med namnet `tsmadmin` krävs ingen ytterligare konfiguration på Tableau Server.

## Steg 2: Konfigurera Tableau Server

Det anpassade namnet på TSM-administratörsgruppen lagras i konfigurationsnyckeln `tsm.authorized.groups`. För att ange ett gruppnamn (annat än `tsmadmin`) måste du uppdatera konfigurationsnyckeln `tsm.authorized.groups` och sedan starta om Tableau Server.

Använd kommandot tsm configuration set för att ställa in gruppnamnets värde. Om du till exempel vill byta namnet på TSM-administratörsgruppen till `myadmingroup` kan du köra följande kommandon:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Anmärkningar**

- Att ställa in konfigurationsnyckeln `tsm.authorized.groups` skriver över alla befintliga värden som har lagrats på den nyckeln.
- Du kan ange flera grupper genom att ange en kommaseparerad lista med gruppnamn som värde.

## Steg 3: Lägg till användare till den nya gruppen

När du har konfigurerat `tsm.authorized.groups` har alla användare, i de nya grupperna du har angett, fullständiga TSM-administrativa rättigheter på Tableau Server.