---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 531a08a630655ff823108fd7e3d4e7dd7d3d6906cc4ca5824e7c33bf21c39418
title: Konfigurera en anpassad TSM-administrationsgrupp
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f391e821b3f0cac4e850cd0efb0ee804e630faa74c48cc601a3952c4ec8d3a5
description: Configure a custom TSM administration group on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera en anpassad TSM-administrationsgrupp

Det här ämnet beskriver hur en anpassad TSM-administrationsgrupp konfigureras.

Som standard skapar installationsprocessen för Tableau Server en grupp vid namn `tsmadmin`. Användare i den här gruppen är auktoriserade som administratörer av TSM. Du kan ändra den här standardgruppen under installationen. Se [Hjälputdata för skriptet initialize-tsm](https://help.tableau.com/current/server-linux/sv-se/initialize_tsm-h.htm).

Följ proceduren i det här avsnittet om du redan har installerat Tableau Server och vill ändra gruppen som används för TSM-administrationen.

Du kan konfigurera Tableau Server till att använda en slumpmässig grupp som en anpassad TSM-administrationsgrupp. När den väl har konfigurerats kan alla användare, som är medlemmar i den anpassade gruppen, administrera TSM.

## Steg 1: Skapa den nya gruppen

Skapa en ny grupp på din dator. Ändra inte behörigheterna för standardgruppen såsom den har skapats av Linux.

## Steg 2: Konfigurera Tableau Server

Det anpassade namnet på TSM-administratörsgruppen lagras i konfigurationsnyckeln `tsm.authorized.groups`. För att ange ett gruppnamn (annat än `tsmadmin`) måste du uppdatera konfigurationsnyckeln `tsm.authorized.groups` och sedan starta om Tableau Server.

Använd kommandot tsm configuration set för att ställa in gruppnamnets värde. Om du till exempel vill byta namnet på TSM-administratörsgruppen till `myadmingroup` kan du köra följande kommandon:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Anmärkningar**

- Att ställa in konfigurationsnyckeln `tsm.authorized.groups` skriver över alla befintliga värden som har lagrats på den nyckeln.
- Om du har användare i den befintliga gruppen `tsmadmin` och konfigurationsnyckeln `tsm.authorized.groups` skrivs över med ett nytt värde är användarna i den befintliga gruppen `tsmadmin` inte längre auktoriserade för TSM.
- Du kan ange flera grupper genom att ange en kommaseparerad lista med gruppnamn som värde.

## Steg 3: Lägg till användare till den nya gruppen

När du har konfigurerat `tsm.authorized.groups` har alla användare, i de nya grupperna du har angett, fullständiga TSM-administrativa rättigheter på Tableau Server.