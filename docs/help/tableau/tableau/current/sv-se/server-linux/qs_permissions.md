---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c039b06514edd7586b2b4518423966ff4082c1334b57a3ee239b856ba0a6941
title: "Snabbstart: behörigheter"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/qs_permissions.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/qs_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b524e24f0c3e111629d73664f9f7e734ff72424182b406f7671bc53e3b7c103
description: "Quick start: create group permission rules for projects."
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Snabbstart: behörigheter

En behörighetsregel är en uppsättning funktioner som definierar vilken åtkomst en grupp användare har till ett visst innehåll, t.ex. en arbetsbok, ett projekt eller en datakälla.

Så hanterar du behörigheter effektivt:

- Ta bort behörigheter från gruppen Alla användare innan flera grupper skapas
- Konfigurera mallbehörigheter på **Standard**\-projektet innan fler projekt skapas
- Hantera behörigheter för grupper och inte användare.
- Hantera behörigheter för projekt och inte innehåll

## Skapa regler med gruppbehörigheter för projekt

Se [huvudartikeln om behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm) för mer information om följande steg. Den här snabbstartsguiden är en översikt och framhäver få viktiga detaljer om behörigheter och behörighetshantering.

### 1\. Lägg till användare till grupper

Ett vanligt sätt att hantera behörigheter är att använda grupper för användare som ska ha samma behörigheter.

1. Lägg till användare på platsen efter behov.
2. Välj **Grupper** på en plats.
3. Skapa efter behov en grupp med alternativet **Lägg till grupp**.
4. Klicka på ett gruppnamn för att öppna det och använd sedan knappen **Lägg till användare** för att lägga till befintliga användare i gruppen.

### 2\. Få åtkomst till behörighetsinställningar på projektnivå

Sidan Utforska visar innehållet på platsen. Använd listrutan för att visa projekt på toppnivå eller alla projekt (för att även se kapslade projekt).

Gå till projektet som ska uppdateras och öppna menyn Åtgärder (…) samt välj Behörigheter.

![En listrutemeny med alternativ för att dela, lägga till i samlingar, byta namn, flytta, ändra behörigheter, ändra ägare och radera projektet.](/tableau/current/sv-se/server-linux/sv-se/Img/project_permissions_actionmenu.png)

### 3\. Skapa en behörighetsregel

Välj **\+ Lägg till grupp/användarregel** för att skapa en ny behörighetsregel.

Mallen listruta erbjuder en genväg för att tillämpa en initial uppsättning kapaciteter för gruppen.

Behörighetsregeln kan efter behov anpassas genom att klicka på en kapacitet och ange den som **Beviljad** eller **Nekad** eller lämna inställningen som **Ospecificerad**.

![Behörighetsnivåer för projekt.](/tableau/current/sv-se/server-linux/sv-se/Img/permissionrule.jpg)

Huruvida en användare kan ange behörigheter beror på dess platsroll, innehållsägande och hur kapaciteten Ange behörigheter är konfigurerad.

### 4\. Se en användares gällande behörigheter

När behörighetsregeln för gruppen har sparats kan de behörigheter som har tillämpas för varje användare visualiseras. Klicka på ett gruppnamn för att visa gruppens användare och deras behörigheter. Hovra över en funktionsruta så visas ett verktygstips som anger om funktionen har beviljats eller inte.

#### Platsroller

En användares platsroll avgör det högsta antalet tillåtna behörigheter för användaren.

- Server- och platsadministratörer kan komma åt och arbeta med allt platsinnehåll.
- Ägare har alltid fullständig åtkomst till det innehåll som de har publicerat. Om de överordnade projektbehörigheterna inte är låsta kan ägare ändra behörigheter för sitt publicerade innehåll.

Mer information finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm) och [Använda projekt för att hantera åtkomst till innehåll](https://help.tableau.com/current/server-linux/sv-se/projects.htm).

#### Tillståndslogik

- **Nekad** har högre prioritet än **Beviljad**.
- **Ospecificerat** fungerar som **Nekad** om inga andra behörigheter anges.
- Innehållsbehörigheter på användarnivå har högre prioritet än innehållsbehörigheter på gruppnivå. Det betyder att användarbehörigheter åsidosätter gruppbehörigheter.

Mer information finns i [Gällande behörigheter](https://help.tableau.com/current/server-linux/sv-se/permission_effective.htm).