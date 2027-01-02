---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c182d9981b06130431144b5625838fe6df961bb1437241b04dec65f42d1cadb
title: Det här behöver du innan du börjar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c35c9bc58a4b574f39748d66862a84436b46e7158f0176a3358e15ea8edebf9c
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Det här behöver du innan du börjar

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Innan du driftsätter Tableau Server på AWS måste du ha följande:

- Ett AWS-konto.
- Ett Amazon EC2-nyckelpar.
    
    Mer information finns i [Amazon EC2-nyckelpar och Windows-instanser](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) i _Amazon EC2 användarguide för Windows-instanser_ på AWS-webbplatsen.
- En Tableau Server\-licens.
    
    - För en fristående Tableau Server-driftsättning måste du [kontakta försäljningen](https://www.tableau.com/sv-se/about/contact#contact_sales) för att få en produktnyckel.
    - För en klusterbaserad driftsättning behöver du en användarbaserad licens (som täcker alla auktoriserade användare av Tableau Server), en kärnbaserad licens (med minst 16 kärnor) eller en Tableau Server\-prenumerationslicens. [Kontakta säljteamet](https://www.tableau.com/sv-se/about/contact#contact_sales) för att få en produktnyckel.
    
    Mer information om licensieringsalternativ för Tableau Server finns i [Licensieringsöversikt](https://help.tableau.com/current/server/sv-se/license_server_overview.htm).
- (Valfritt) En domän som hanteras av Amazon Route 53.
- (Valfritt) Ett SSL-certifikat som hanteras av AWS Certificate Manager i regionen där du distribuerar Tableau Server.
- Lagring på Amazon EC2-instans (en allmän SSD (gp2) rekommenderas).
- (Valfritt) En elastisk IP-adress om du inte använder ELB eller Amazon Route53.