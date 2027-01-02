---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59db3a2490c5dac700ec341e49146052f4f31c76736f9bf88303975b60c20f0c
title: Validera installationen
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8212e9b4e0d44bdb2bedaad00e390c9e9322083eb76c5c39b66156b2a8a62785
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Hoppa till huvudinnehåll](#main-content)

# Validera installationen

Om du vill verifiera att Tableau Server har installerats och fungerar korrekt, och om du vill granska de inbyggda administratörsvyerna, måste du installera PostgreSQL-drivrutinen.

## Förutsättningar

Innan du fortsätter med stegen i det här avsnittet ser du till att följande krav är uppfyllda enligt beskrivningen i [Installera och konfigurera Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/install_config_top.htm):

- [Installera och initiera TSM](https://help.tableau.com/v0.0/server-linux/sv-se/setup.htm)
- [Aktivera och registrera Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/activate.htm)
- [Konfigurera initiala nodinställningar](https://help.tableau.com/v0.0/server-linux/sv-se/config_general.htm)
- [Lägg till ett administratörskonto](https://help.tableau.com/v0.0/server-linux/sv-se/startup.htm)

## Installera PostgresSQL-drivrutinen och validera installationen

Så här validerar du installationen:

1. Ladda ner PostgreSQL-drivrutiner från [nedladdningssidan för drivrutiner](https://www.tableau.com/sv-se/support/drivers).
2. Kopiera .jar-filen till den här mappen (du kanske måste skapa den manuellt): `/opt/tableau/tableau_driver/jdbc`.
3. Starta om TSM:
    
    `tsm restart`
4. Gå till [Administrativa vyer](https://help.tableau.com/v0.0/server-linux/sv-se/adminview.htm) i Tableau Server för att verifiera att drivrutinerna är installerade.