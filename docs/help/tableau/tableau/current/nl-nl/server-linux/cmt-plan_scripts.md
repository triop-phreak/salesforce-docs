---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04f629c8106680cf16b91e764928a2b6db15e71ba7516c5e706990bc04fcd592
title: "Migratieplannen: Migratiescripts"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c2e3484c53da2cfa9fcff10032eb1017f59a8ca7d72b0e1e33b16e8affc6557
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migratieplannen: Migratiescripts

De volgende stap voor het maken van een migratieplan in de Content Migration Tool van Tableau is om alle scripts te maken die u vóór of na de migratie met uw plan wilt uitvoeren.

## Stap 1: Voor de migratie

Het gedeelte Run Pre Migration van het scherm is gewijd aan scripts die vóór de migratie worden uitgevoerd.

![Instellingen om het uitvoeren van pre-migratie mogelijk te maken.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-script-pre.png)

Voor meer informatie kunt u uw cursor over het helppictogram naast een veld bewegen. Om te beginnen met uw pre-migratiescripts selecteert u Enable, waardoor vervolgens de onderstaande velden worden geactiveerd.

#### Working Directory

Dit is de werkdirectory voor het script. De standaard directory is dezelfde map als het migratieplan. Klik op de knop Bladeren om een andere map te selecteren. De Reset \-knop herstelt de huidige migratieplanmap als werkdirectory.

#### Run

In deze vervolgkeuzelijst kunt u kiezen of u een aangepast script of een uitvoerbaar bestand met parameters wilt uitvoeren.

#### Command Executable

Als u Executable with Parameters hebt geselecteerd in het menu Run , verschijnt dit veld. Dit is het bestandspad naar de uitvoerbare opdracht dat vóór de migratie moet worden uitgevoerd. Typ het rechtstreeks in of gebruik de bladerknop om het uitvoerbare bestand te vinden. Dit is een verplicht veld.

#### Command Parameters

Als u Executable with Parameters hebt geselecteerd in het vervolgkeuzemenu Uitvoeren verschijnt dit veld. Voer hier de opdrachtregelparameters in die u wilt gebruiken met de uitvoerbare opdracht.

#### Script

Als u Custom script hebt geselecteerd in het menu Uitvoeren, voer dan hier uw pre-migratiescript in. Het wordt uitgevoerd als een \*.cmd-bestand. Dit is een verplicht veld.

## Stap 2: Na de migratie

De helft Run Post Migration van het scherm is bestemd voor scripts die na de migratie worden uitgevoerd.

![Interface voor het configureren van scripts na migratie met velden voor uitvoerbare bestanden en parameters.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-script-post.png)

Voor meer informatie kunt u uw cursor over het helppictogram naast een veld bewegen. Selecteer Enable om met de post-migratiescripts te beginnen, waardoor vervolgens de onderstaande velden worden geactiveerd.

#### Working Directory

Dit is de werkdirectory voor het script. De standaard directory is dezelfde map als het migratieplan. Klik op de knop Bladeren om een andere map te selecteren. De Reset \-knop herstelt de huidige migratieplanmap als werkdirectory.

#### Run

In deze vervolgkeuzelijst kunt u kiezen of u een aangepast script of een uitvoerbaar bestand met parameters wilt uitvoeren.

#### Command Executable

Als u Executable with Parameters hebt geselecteerd in het menu Run , verschijnt dit veld. Dit is het bestandspad naar de uitvoerbare opdracht dat vóór de migratie moet worden uitgevoerd. Typ het rechtstreeks in of gebruik de bladerknop om het uitvoerbare bestand te vinden. Dit is een verplicht veld.

#### Opdrachtparameters

Als u Executable with Parameters hebt geselecteerd in het menu Run , wordt dit veld weergegeven. Voer hier de opdrachtregelparameters in die u wilt gebruiken met de uitvoerbare opdracht.

#### Script

Als u Custom script hebt geselecteerd in het menu Run , voer dan hier uw post-migratiescript in. Het wordt uitgevoerd als een \*.cmd-bestand. Dit is een verplicht veld.

## Stap 3: Doorgaan met de volgende stap

Als u klaar bent, klikt u op Next.

![Het pictogram Volgende.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-icon-next.png)

## Wie kan dit doen?

Tableau-sitegebruiker met een Explorer-rol of hoger. Als u inhoud wilt migreren, moeten de opties **Weergave** en **Een kopie downloaden/opslaan** beschikbaar zijn voor werkmappen op de bronsite en **Weergave** en **Publiceren** voor doelprojecten op de bestemmingssite. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.