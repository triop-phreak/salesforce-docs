---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e857258b879dc97d8b768a3cd7d9f90459927b259f58166cecf56df3404ad080
title: Alle Active Directory-groepen regelmatig synchroniseren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbaff4914b7c4d956234878a4c986b176d388dca1b7f6d9df8948f4723425c22
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Alle Active Directory-groepen regelmatig synchroniseren

Nadat u Active Directory-groepen hebt geïmporteerd in Tableau Server, kunt u ervoor zorgen dat ze gesynchroniseerd blijven in Tableau Server door een planning in te stellen. U kunt ook op elk gewenst moment alle Active Directory-groepen op de server synchroniseren. De minimale siterolinstelling voor de groep wordt toegepast wanneer gebruikers worden gesynchroniseerd.

**Opmerking:** in de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen.

Vanaf versie 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3 en 2023.1 kunt u een maximale tijdslimiet instellen voor hoe lang een geplande groepssynchronisatie mag duren voordat deze wordt geannuleerd. De standaardtijdslimiet is 4 uur. Zie [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync) voor meer informatie.

## 1 Een minimale siterol voor synchronisatie instellen

Klik op een site op Groepen. Selecteer een groep en klik vervolgens op Acties > Minimale siterol. Selecteer de minimale siterol en klik vervolgens op Siterol wijzigen. Server- en sitebeheerders kunnen de minimale siterol instellen voor groepsgebruikers, die moet worden toegepast tijdens de synchronisatie van Active Directory. Als u geen minimale siterol instelt, worden nieuwe gebruikers als Zonder licentie toegevoegd.

![Een vervolgkeuzemenu met opties om een siterol voor een groep te wijzigen.](/tableau/next/nl-nl/server-linux/nl-nl/Img/qs_adsync_1.png)

Door synchronisatie kan de siterol van een gebruiker worden bevorderd, maar nooit verlaagd.

## 2 De planning instellen

Serverbeheerders kunnen synchronisatie inschakelen voor alle Active Directory-groepen op het tabblad Algemeen van de pagina Instellingen voor de server. Schakel synchronisatie in, selecteer de frequentie-instellingen en klik vervolgens op Opslaan.

![Een formulier met opties om Active Directory-synchronisatie op een regelmatig schema in te stellen.](/tableau/next/nl-nl/server-linux/nl-nl/Img/qs_adsync_2.png)

Alle Active Directory-groepen op de server worden volgens dezelfde planning gesynchroniseerd.

## 3 Synchronisatie on-demand uitvoeren (optioneel)

Klik op het tabblad Algemeen van de pagina Instellingen op Alle groepen synchroniseren om direct alle Active Directory-groepen te synchroniseren op Tableau Server. U kunt op elk gewenst moment op deze knop klikken om ervoor te zorgen dat nieuwe gebruikers en wijzigingen worden doorgevoerd in alle Active Directory-groepen op de server.

![Een formulier met instellingsopties voor Active Directory-synchronisatie, inclusief de optie om alle groepen te synchroniseren.](/tableau/next/nl-nl/server-linux/nl-nl/Img/qs_adsync_3.png)

Klik op Alle groepen synchroniseren om alle Active Directory-groepen op de server buiten een planning om te synchroniseren.

## 4 De status van synchronisatietaken bekijken

Server- en sitebeheerders kunt de resultaten van Active Directory-synchronisatietaken bekijken in de beheerweergave **Achtergrondtaken voor niet-extracten**. Klik op Status op de server of op een site. Klik onder Analyse op Achtergrondtaken voor niet-extracten en filter op de taken Synchroniseren van Active Directory-groepen in wachtrij plaatsen en Active Directory-groep synchroniseren.

![Venster Serverstatus met de achtergrondtaken die op de server worden uitgevoerd.](/tableau/next/nl-nl/server-linux/nl-nl/Img/groups_adsync_viewtasks.png)

**Synchroniseren van Active Directory-groepen in wachtrij plaatsen** plaatste de uit te voeren taken **Synchroniseren van Active Directory-groepen** in de wachtrij.