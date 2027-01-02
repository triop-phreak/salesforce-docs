---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e8d4827bd514dc701fd7600d74dfce18b7498b82a91c86b48508e1a219a4990
title: tsm-kommandoradsreferens
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/tsm.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfffbec942da05c689c5c08278620065124328f15f24579c74acb97a81fbdbb8
description: Reference for the Tableau Services Manager (TSM) command line interface.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm-kommandoradsreferens

Ämnena i det här avsnittet innehåller referensinnehåll för kommandoradsgränssnitt (CLI) för Tableau Services Manager (TSM) för att stödja Tableau Server.

TSM används för att hantera installation och konfiguration av Tableau Server. Se [Översikt över Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm) för mer information om TSM.

Du kan automatisera installations- och konfigurationsuppgifter som stöds av TSM CLI med TSM API. Mer information om förhandsversionen (Alpha) av TSM API finns i [Tableau Services Manager API](https://help.tableau.com/v0.0/api/tsm_api/sv-se/index.htm).

Letar du efter tsm-kommandon för Tableau Server i Windows? Läs mer i [tsm-kommandon](https://help.tableau.com/current/server/sv-se/tsm.htm "Öppnar avsnittet på en ny webbläsarflik").

## Använda tsm CLI

Du kan köra tsm-kommandon på den initiala noden (noden där TSM är installerat) och på alla ytterligare noder i klustret.

För att köra tsm-kommandon måste du öppna en kommandotolk.

1. Öppna en kommandotolk med ett konto som är medlem i gruppen `tsmadmin` på en nod i klustret.
2. Kör önskat kommando. Om du kör kommandot från en annan nod än den initiala noden ska du inkludera alternativet `-s` för att ange URL:en till den initiala noden med namn (inte IP-adress) och inkludera TSM-porten 8850.
    
    Så här ser du versionen av TSM och Tableau Server från den initiala noden:
    
    `tsm version`
    
    Så här ser du versionen av TSM och Tableau Server från en ytterligare nod:
    
    `tsm version -s https://<inital_node_name>:8850`
    
    Till exempel:
    
    `tsm version -s https://myTableauHost:8850`

## Autentisering med tsm CLI

Från och med 2019.2-versionen av Tableau Server kommer du inte att behöva ange ett lösenord för att köra tsm-kommandon om följande är sant:

- Kontot du kör kommandon med är en medlem av den TSM-auktoriserade gruppen, som standard gruppen `tsmadmin`. Tableau-oprivilegierad användare (som standard användaren `tableau`) och rotkontot kan också köra TSM-kommandon.
- Du kör kommandon lokalt på den Tableau Server som kör tjänsten Tableau Server-administrationsstyrenhet. Som standard installeras och konfigureras tjänsten Tableau Server-administrationsstyrenhet på den initiala noden i en distribuerad driftsättning.

### Logga in på tsm CLI lokalt

Om du kör tsm-kommandon på den lokala datorn med ett användarkonto som är medlem i en TSM-auktoriserad grupp behöver du inte ange ett lösenord. I det här fallet kör du bara kommandot, till exempel:

`tsm version`

### Logga in på tsm CLI på distans

Om du kör TSM-kommandon från en nod i ett kluster där tjänsten Tableau Server-administrationsstyrenhet inte körs måste du autentisera en session med tjänsten Tableau Server-administrationsstyrenhet på fjärrdatorn innan du kan köra kommandon. Kör till exempel följande kommando:

`tsm login -s <server_name> -u <account_name>`

`<server_name>` är namnet på noden där tjänsten Tableau Server-administrationsstyrenhet körs och `<account_name>` är ett konto som är medlem i en TSM-auktoriserad grupp.

När du har kört det här kommandot blir du tillfrågad om ett lösenord. När kontot har autentiserats kan du köra TSM-kommandon.

Av säkerhetsskäl bör du inte publicera TSM-porten (`8850` som standard) på internet.

### Visa och lägga till konton i den TSM-auktoriserade gruppen

Den TSM-auktoriserade gruppen skapas under serverinstallationen. Den TSM-auktoriserade gruppen får namnet `tsmadmin` som standard. Om du skapade en alternativ TSM-auktoriserad grupp under installationen ersätter du gruppnamnet med `tsmadmin` i följande kodexempel.

Om du vill visa användarkonton i gruppen `tsmadmin` kör du följande kommando:

`grep tsmadmin /etc/group`

Så här lägger du till ett användarkonto i gruppen `tsmadmin`:

`sudo usermod -G tsmadmin -a <username>`

## Skriva skript och automatisera med tsm CLI

Kör automation på en Tableau Server utan ett lösenord i skriptfilen genom att köra skriptet på den initiala noden med ett konto i rätt TSM-auktoriserad grupp. Mer information finns i avsnittet ”Autentisering” ovan.

## Visa hjälpinnehåll i skalprogrammet

Om du vill visa minimalt hjälpinnehåll från en kommandorad använder du kategorin `tsm help`.

### Synopsis

`tsm help [category] [command]`

### Kommandon

`tsm help`

Hjälp för alla tsm-kommandon

`tsm help <category>`

Visa hjälp för en specifik kommandokategori. Till exempel `tsm help authentication`.

`tsm help <category> <command>`

Visa hjälp för ett specifikt kommando. Till exempel `tsm help authentication open-id`.

`tsm help commands`

Lista alla kommandon eller kategorier på toppnivå.

## Kategorier

## Andra artiklar i det här avsnittet