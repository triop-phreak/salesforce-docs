---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5637db42741bc88dedc2b3b72f88d9410c1912072c9d1a54273b3eed9ec14c0e
title: Configurare Private Connect in entrata
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_inbound_setup.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_inbound_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 373c37ea1a45ae117613d6b84488ce92a5da481b44b241301d52025f56b60458
description: Questo argomento illustra come configurare Private Connect in entrata per un sito Tableau Cloud
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurare Private Connect in entrata

Questo argomento illustra come configurare Private Connect in entrata per un sito Tableau Cloud.

## Prerequisiti

- Verifica che l’organizzazione abbia abilitato Private Connect in entrata. Per controllare, accedi a Tableau Cloud Manager e seleziona Impostazioni. Se non è presente la scheda Private Connect, contatta il tuo account executive per abilitare Private Connect in entrata.
- Registra il Nome del pod Tableau Cloud. Ad esempio, se il nome host del sito è `10ay.online.tableau.com`, il nome del pod è “10ay”.
- Registra il nome del tenant di Tableau Cloud Manager (TCM).. Ad esempio, se l’URL di TCM è `mytenant.cloudmanager.tableau.com`, il nome del tenant è “mytenant”.
- Registra la regione comune sia al cloud privato virtuale (VPC) che al pod di Tableau Cloud. Il tuo account AWS deve avere un VPC nella stessa regione del pod di Tableau Cloud. Consulta [Indirizzi IP per l’autorizzazione del provider di dati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#safelist) per una tabella con un elenco di pod e regioni.
- Registra il Nome del servizio endpoint per la regione del pod. Il Nome del servizio endpoint è nella tabella Regioni AWS, IAM ARN e nomi del servizio endpoint nella pagina Private Connect di Tableau Cloud Manager.
- Per il VPC devono essere abilitati i nomi host DNS (Domain Name System) e la risoluzione DNS. Per maggiori informazioni, consulta [Attributi DNS per il VPC](https://docs.aws.amazon.com/it_it/vpc/latest/userguide/AmazonDNS-concepts.html#vpc-dns-support) nella documentazione di AWS.

## Fase 1. Creare un endpoint VPC

Crea nel tuo account AWS un endpoint VPC di interfaccia che si connetta al servizio endpoint di Tableau Cloud. Per maggiori informazioni, consulta [Creare un endpoint VPC](https://docs.aws.amazon.com/it_it/vpc/latest/privatelink/create-interface-endpoint.html#create-interface-endpoint-aws) nella documentazione di AWS.

1. Name tag (Etichetta nome) (facoltativo): assegna un nome all’endpoint, se lo desideri.
2. Type (Tipo): seleziona la categoria Endpoint services that use NLBs and GWLBs (Servizi endpoint che utilizzano NLB e GWLB).
3. Service name (Nome del servizio): utilizza il nome del servizio endpoint che hai registrato nei prerequisiti.
4. Seleziona Verify service (Verifica il servizio) per procedere con l’installazione.
5. Assicurati che l’opzione Enable Cross Region endpoint (Abilita l’endpoint tra regioni) non sia selezionata.
6. VPC: seleziona il tuo VPC AWS.
7. Subnets (Subnet): seleziona le subnet in almeno due aree di disponibilità per una disponibilità elevata.
8. Assicurati che l’opzione Enable DNS Name (Abilita nome DNS) non sia selezionata. Configurerai manualmente il DNS privato nella fase 5.
9. Security group (Gruppo di sicurezza): seleziona un gruppo di sicurezza esistente o creane uno. Configurerai i gruppi di sicurezza nella fase 3.
10. Seleziona Create endpoint (Crea endpoint). Lo stato del nuovo endpoint dovrebbe essere Pending acceptance (In attesa di accettazione).
11. Seleziona il nuovo endpoint per visualizzare Details (Dettagli).
12. Registra l’ID endpoint. Esempio: `vpce-0123456789abcdef0`
13. Registra la prima voce nell’elenco DNS names (Nomi DNS). Esempio: `vpce-0123456789abcdef0-12345678.vpce-svc-0123456789abcdef0.us-west-2.vpce.amazonaws.com`

## Fase 2: Configurare l’endpoint in Tableau Cloud Manager

Configura il lato Tableau Cloud di Private Connect.

1. Accedi a TCM.
2. Seleziona Impostazioni > Private Connect.
3. In Connessioni in entrata, seleziona Crea.
4. Fornisci un Nome e una Descrizione per la connessione privata in entrata.
5. Seleziona la regione. La regione corrisponde alla regione VPC e alla regione del pod di Tableau.
6. ID Endpoint VPC: utilizza l’ID endpoint che hai registrato nella fase 1.
7. Seleziona Crea. Il nuovo stato dell’endpoint dovrebbe essere Allocating (Allocazione).
8. Il provisioning può richiedere qualche minuto. Nel menu Azioni (...) della nuova connessione privata fai clic su Sincronizza per aggiornare lo stato.
9. La connessione privata è pronta quando lo stato è Pronto in TCM e Available (Disponibile) nella pagina Endpoint di AWS. Aggiorna l’elenco degli endpoint con l’icona Aggiorna.

## Fase 3. Configurare i gruppi di sicurezza

Configura una regola per un gruppo di sicurezza AWS per consentire il traffico. Per maggiori informazioni, consulta [Controllare il traffico verso le tue risorse AWS utilizzando gruppi di sicurezza](https://docs.aws.amazon.com/it_it/vpc/latest/userguide/vpc-security-groups.html) nella documentazione di AWS.

- **Endpoint Security Group** (Gruppo di sicurezza endpoint): consente l’accesso HTTPS all’endpoint VPC.

Tieni presente che la tua architettura di rete specifica potrebbe richiedere altre configurazioni di gruppi di sicurezza.

Dopo aver stabilito correttamente la connessione e configurato il gruppo di sicurezza, procedi alle fasi 4 e 5 in [DNS per Private Connect in entrata](https://help.tableau.com/current/online/it-it/private_connect_inbound_dns.htm).