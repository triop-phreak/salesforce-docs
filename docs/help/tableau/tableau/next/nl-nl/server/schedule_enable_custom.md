---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 161f8bc8c87c9c2669a8e67bd787c001338d3394b8b4e4a690c588044a84d9cd
title: Aangepaste planningen voor abonnementen inschakelen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/schedule_enable_custom.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 219a2a66cb8463e4de6ece5f283e7335db2a594d84a7ea6128f3800d5bc42ad0
description: Enable custom subscription schedules per site on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aangepaste planningen voor abonnementen inschakelen

Met aangepaste planningen voor abonnementen kunnen gebruikers e-mailberichten ontvangen volgens een planning die zij zelf bepalen, in plaats van een vaste planning die door een serverbeheerder is bepaald. Aangepaste planningen voor abonnementen zijn sinds maart 2017 beschikbaar voor gebruikers van Tableau Cloud en deze planningen kunnen nu per site worden ingeschakeld in Tableau Server versie 2018.2. Het inschakelen van aangepaste planningen voor abonnementen is een definitieve wijziging op alle sites waar u deze wijziging doorvoert. Voor sites waarvoor u geen aangepaste planningen inschakelt, blijven vaste schema's gelden die door een serverbeheerder zijn ingesteld.

## Aangepaste planningen inschakelen

Voordat u aangepaste planningen op een of meer sites kunt inschakelen, moet u eerst aangepaste planningen op Tableau Server inschakelen en vervolgens aangepaste planningen op een of meer sites op die server inschakelen. Voor meer informatie over het inschakelen van abonnementen op Tableau Server, verwijzen wij u naar [Een site voor abonnementen instellen](https://help.tableau.com/v0.0/server/nl-nl/subscribe.htm).

**Stap 1: Aangepaste planningen inschakelen op Tableau Server**

Voer de volgende opdrachten uit via een opdrachtprompt met Tableau-beheerdersrechten:

```
tsm configuration set -k features.SelfServiceSchedules -v true
tsm pending-changes apply
```

Met deze bewerking wordt Tableau Server opnieuw gestart.

**Stap 2: Aangepaste planningen op een site inschakelen**

1. Log als serverbeheerder met behulp van een webbrowser in op Tableau Server:
    
    ```
    https://<hostname>/#/login
    ```
2. Blader naar de pagina **Site-instellingen** voor een site en schakel vervolgens aangepaste planningen in:
    
    1. Klik op **Alle sites** en kies vervolgens een van de sites in de vervolgkeuzelijst.
    2. Klik op **Instellingen**.
    3. Schakel op het tabblad **Algemeen**, onder **Abonnementen**, het volgende selectievakje in: **Vaste planningen die zijn gemaakt door beheerders definitief converteren naar aangepaste planningen die zijn gemaakt door gebruikers. (U kunt dit niet ongedaan maken)**.
    4. Klik op **Opslaan**.

Wanneer aangepaste planningen op een site zijn ingeschakeld, worden alle vaste planningen met een abonnement omgezet naar een gelijkwaardige aangepaste planning.