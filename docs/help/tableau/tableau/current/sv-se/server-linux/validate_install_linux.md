---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3edc901bdc6b18f9ffa26a8c367df1527e75a38d1cef7160599c12762a5cd8d4
title: Validera installationen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc2317ddc8af0917cd7adbfac823a0f0effe063a6080f74f93fa621b7d2e0e42
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Hoppa till huvudinnehåll](#main-content)

# Validera installationen

Om du vill verifiera att Tableau Server har installerats och fungerar korrekt, och om du vill granska de inbyggda administratörsvyerna, måste du installera PostgreSQL-drivrutinen.

## Förutsättningar

Innan du fortsätter med stegen i det här avsnittet ser du till att följande krav är uppfyllda enligt beskrivningen i [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/install_config_top.htm):

- [Installera och initiera TSM](https://help.tableau.com/current/server-linux/sv-se/setup.htm)
- [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/activate.htm)
- [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm)
- [Lägg till ett administratörskonto](https://help.tableau.com/current/server-linux/sv-se/startup.htm)

## Installera PostgresSQL-drivrutinen och validera installationen

Så här validerar du installationen:

1. Ladda ner PostgreSQL-drivrutiner från [nedladdningssidan för drivrutiner](https://www.tableau.com/sv-se/support/drivers).
2. Kopiera .jar-filen till den här mappen (du kanske måste skapa den manuellt): `/opt/tableau/tableau_driver/jdbc`.
3. Starta om TSM:
    
    `tsm restart`
4. Gå till [Administrativa vyer](https://help.tableau.com/current/server-linux/sv-se/adminview.htm) i Tableau Server för att verifiera att drivrutinerna är installerade.