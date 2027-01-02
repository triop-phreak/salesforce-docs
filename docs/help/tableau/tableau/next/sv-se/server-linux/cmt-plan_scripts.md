---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68a3ca439279d45e99912f128654da552aed8736ef9b41af3cb77489b7b966a4
title: "Migreringsplaner: migreringsskript"
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddf52c83b0507eec0e799d3672bc654af79240ea8151ad7b7da9e22061213a81
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Migreringsplaner: migreringsskript

Nästa steg för att skapa en migreringsplan i Tableau Content Migration Tool är att skapa alla skript du vill köra med din plan före och efter migreringen.

## Steg 1: förmigrering

Avsnittet Run Pre Migration på skärmen behandlar de skript som kommer att köras före migreringen.

![Inställningar för att aktivera förmigrering.](/tableau/next/sv-se/server-linux/sv-se/Img/cmt-plan-script-pre.png)

Vart och ett av fälten har en hjälpikon som visar information när du rör markören över den. Starta med dina förmigreringsskript genom att välja Enable, vilket därefter aktiverar fälten nedan.

#### Working Directory

Detta är skriptets arbetskatalog. Standardkatalogen är samma katalog som migreringsplanen. Klicka på bläddringsknappen om du vill välja en annan mapp. Knappen Reset återställer den aktuella mappen för migreringsplanen som arbetskatalogen.

#### Run

I den här listrutan kan du välja om du vill köra ett anpassat skript eller en körbar fil med parametrar.

#### Command Executable

Om du valde Executable with Parameters från menyn Run kommer det här fältet att visas. Detta är sökvägen till den körbara kommandofilen som ska köras före migrering. Skriv in det direkt eller använd bläddringsknappen för att hitta den körbara filen. Detta är ett obligatoriskt fält.

#### Command Parameters

Om du valde Executable with Parameters från listmenyn Kör så kommer det här fältet att visas. Här anger du de kommandoradsparametrar som ska användas med den körbara kommandofilen.

#### Skript

Om du valde Custom script från menyn Kör så anger du ditt förmigreringsskript här. Den körs som en \*.cmd-fil. Detta är ett obligatoriskt fält.

## Steg 2: efter migrering

Run Post Migration\-halvan av skärmen behandlar skript som kommer att köras efter migreringen.

![Ett gränssnitt för att konfigurera skript efter migrering, med fält för en körbar fil och parametrar.](/tableau/next/sv-se/server-linux/sv-se/Img/cmt-plan-script-post.png)

Vart och ett av fälten har en hjälpikon som visar information när du rör markören över den. Starta med dina skript efter migrering genom att välja Enable, vilket därefter aktiverar fälten nedan.

#### Working Directory

Detta är skriptets arbetskatalog. Standardkatalogen är samma katalog som migreringsplanen. Klicka på bläddringsknappen om du vill välja en annan mapp. Knappen Reset återställer den aktuella mappen för migreringsplanen som arbetskatalogen.

#### Run

I den här listrutan kan du välja om du vill köra ett anpassat skript eller en körbar fil med parametrar.

#### Command Executable

Om du valde Executable with Parameters från menyn Run kommer det här fältet att visas. Detta är sökvägen till den körbara kommandofilen som ska köras före migrering. Skriv in det direkt eller använd bläddringsknappen för att hitta den körbara filen. Detta är ett obligatoriskt fält.

#### Kommandoparametrar

Om du valde Executable with Parameters från menyn Run visas det här fältet. Här anger du de kommandoradsparametrar som ska användas med den körbara kommandofilen.

#### Skript

Om du valde Custom script från menyn Run anger du ditt skript efter migrering här. Den körs som en \*.cmd-fil. Detta är ett obligatoriskt fält.

## Steg 3: Fortsätt till nästa steg

Klicka på Next när du är klar.

![Ikonen för nästa.](/tableau/next/sv-se/server-linux/sv-se/Img/cmt-icon-next.png)

## Vem kan göra detta?

Tableau-platsanvändare med rollen Explorer eller högre. Du måste ha behörigheterna **Visa** och **Ladda ner/Spara en kopia** för arbetsböcker på källplatsen och möjligheter att **Visa** och **Publicera** för målprojekt på målplatsen. Du hittar mer information i [Behörigheter](https://help.tableau.com/v0.0/server-linux/sv-se/permissions.htm).