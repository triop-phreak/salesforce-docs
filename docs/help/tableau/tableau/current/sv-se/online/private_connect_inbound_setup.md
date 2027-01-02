---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 856ca0d3656559ac7e9437aba670b27f2d129917bbb94f2824f480caf2d76cbf
title: Konfigurera Inkommande privat anslutning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_inbound_setup.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_inbound_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23251fad0cf2426c7f97841c55d02985be01ea05fc21477bb07e449b379ca659
description: I det här avsnittet förklarar vi hur du konfigurerar Inkommande privat anslutning för en Tableau Cloud-plats
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Inkommande privat anslutning

I det här avsnittet förklarar vi hur du konfigurerar Inkommande privat anslutning för en Tableau Cloud-plats.

## Förutsättningar

- Kontrollera att din organisation har aktiverat Inkommande privat anslutning. Logga in i Tableau Cloud Manager och välj Inställningar för att kontrollera detta. Om du inte har fliken Privat anslutning ska du kontakta din kontoansvariga för att aktivera Inkommande privat anslutning.
- Registrera Tableau Cloud-datacentrets namn. Om platsens värdnamn till exempel är `10ay.online.tableau.com` är datacenternamnet ”10ay”.
- Registrera Tableau Cloud Manager-klientens (TCM) namn. Om TCM-URL:en till exempel är `mytenant.cloudmanager.tableau.com` är klientnamnet ”mytenant”.
- Registrera samma Region för Virtual Private Cloud (VPC) och Tableau Cloud-datacentret. (Ditt AWS-konto måste ha en VPC i samma region som Tableau Cloud-datacentret.) En tabell med en lista över datacenter och regioner finns i [IP-adresser i för auktorisering av dataleverantörer](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#safelist).
- Registrera Slutpunktstjänstens namn för datacentrets region. Slutpunktstjänstens namn finns i tabellen AWS-regioner, IAM ARN och slutpunktstjänstnamn på Tableau Cloud Manager-sidan Privat anslutning.
- VPC:n måste ha DNS-värdnamn (Domain Name System) och DNS-upplösning aktiverat. Mer information finns i [DNS attributes for your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html#vpc-dns-support) i AWS-dokumentationen (på engelska).

## Steg 1: Skapa en VPC-slutpunkt

Skapa en VPC-slutpunkt i AWS-kontot som ansluter till Tableau Cloud-slutpunktstjänsten. Mer information finns i [Create a VPC endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html#create-interface-endpoint-aws) i AWS-dokumentationen (på engelska).

1. Namntagg (valfritt): Namnge slutpunkten om du vill.
2. Typ: Välj kategorin Slutpunktstjänster som använder NLB och GWLB.
3. Tjänstnamn: Använd det slutpunktstjänstnamn som du registrerade under förutsättningssteget.
4. Välj Verifiera tjänst för att fortsätta med konfigurationen.
5. Kontrollera att Aktivera slutpunkt över olika regioner inte är markerat.
6. VPC: Välj din AWS VPC.
7. Undernät: Välj undernät i minst två tillgänglighetszoner för hög tillgänglighet.
8. Kontrollera att Aktivera DNS-namn inte är markerat. (Konfigurera privat DNS manuellt i steg 5.)
9. Säkerhetsgrupp: Välj en befintlig säkerhetsgrupp eller skapa en. (Konfigurera säkerhetsgrupper i steg 3.)
10. Välj Skapa slutpunkt. Den nya slutpunktsstatusen ska vara Väntar på godkännande.
11. Välj den nya slutpunkten för att visa Information.
12. Registrera Slutpunkts-ID. (Exempel: `vpce-0123456789abcdef0`.)
13. Registrera den första posten i listan över DNS-namn. (Exempel: `vpce-0123456789abcdef0-12345678.vpce-svc-0123456789abcdef0.us-west-2.vpce.amazonaws.com`.)

## Steg 2: Konfigurera slutpunkten i Tableau Cloud Manager

Konfigurera Tableau Cloud-sidan för Privat anslutning.

1. Logga in i TCM.
2. Välj Inställningar > Privat anslutning.
3. Välj Skapa under Inkommande anslutningar.
4. Ange Namn och Beskrivning för den inkommande privata anslutningen.
5. Välj Region. Regionen matchar VPC-regionen och Tableau-datacenterregionen.
6. Slutpunkts-ID för VPC: Använd det slutpunkts-ID som du registrerade i steg 1.
7. Välj Skapa. Den nya slutpunktsstatusen ska vara Allokerar.
8. Provisioneringen kan ta några minuter. Klicka på Synkronisera i menyn Åtgärder (...) för den nya privata anslutningen för att uppdatera statusen.
9. Den privata anslutningen är klar när statusen är Klar i TCM och Tillgänglig på AWS-sidan Slutpunkter. (Uppdatera slutpunktslistan med uppdateringsikonen.)

## Steg 3: Konfigurera säkerhetsgrupper

Konfigurera en regel för en AWS-säkerhetsgrupp för att tillåta trafik. Mer information finns i [Control traffic to your AWS resources using security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html) i AWS-dokumentationen (på engelska).

- **Säkerhetsgrupp för slutpunkt**: Tillåt HTTPS till VPC-slutpunkten.

Tänk på att just din nätverksarkitektur kan kräva andra säkerhetsgruppskonfigurationer.

När du har upprättat anslutningen och konfigurerat säkerhetsgruppen fortsätter du till steg 4 och 5 i [DNS för Inkommande privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_inbound_dns.htm).