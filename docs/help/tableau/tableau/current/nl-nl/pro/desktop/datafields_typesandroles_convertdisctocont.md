---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6f06f944c72bb0b1f5c6867a38240bc1d937b84f25d1bfe0980b276d59092cc
title: Velden converteren van discreet naar continu en omgekeerd
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35a26549a6c1363c78a19c710be59aba869f8f23593009782d1f69eb1b9b13dc
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Velden converteren van discreet naar continu en omgekeerd

U kunt meetwaarden converteren van discreet naar continu en van continu naar discreet. En u kunt datumdimensies en andere numerieke dimensies converteren naar discreet of continu. Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over continue en discrete velden.

U kunt ook [Een meetwaarde omzetten in een dimensie](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_convertdimtomeas.htm).

## Meetwaarden converteren

U kunt meetwaarden converteren van discreet naar continu en van continu naar discreet. Klik op het veld en kies Discreet of Continu. Het veld is groen als het continu is en blauw als het discreet is.

Klik voor meetwaarden in het venster Data met de rechtermuisknop op het veld en kies Converteren naar discreet of Converteren naar continu. De kleur van het veld verandert dienovereenkomstig.

## Datumvelden converteren

U kunt datumvelden converteren tussen discreet en continu. Discrete datums fungeren als labels en continue datums hebben een as die lijkt op een meetwaarde.

Klik op een Datumveld in de weergave en kies een van de opties in het contextmenu om het te wijzigen van discreet naar continu of van continu naar discreet.

Om een datumveld in het venster Data (en dus om het standaardresultaat te bepalen wanneer u naar een weergave sleept), klikt u met de rechtermuisknop op het veld en kiest u Converteren naar discreet of Converteren naar continu.

## Het dialoogvenster Veld neerzetten gebruiken

In sommige gevallen kunt u sneller met de rechtermuisknop klikken en een veld uit het deelvenster Data naar de weergave slepen (Option indrukken en slepen op een Mac). Hiermee opent u het dialoogvenster Veld neerzetten met verschillende vormen van het veld. De beschikbare opties zijn afhankelijk van het datatype van het veld dat wordt gesleept. Het primaire doel van dit dialoogvenster is het kiezen van de aggregatie, maar het bevat wellicht ook opties voor het wijzigen van een dimensie in een meetwaarde of voor het kiezen tussen doorlopend en discreet.

![](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dropfield_string.png "Het dialoogvenster Veld neerzetten voor een tekenreeksdimensie")

Selecteer de optie die u wilt gebruiken en klik op OK om de sleepbewerking te voltooien.