---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a51671292195968faa373c3a95c130cdaf2c424aa0fd3ba5b10f8090dfd240ce
title: Kerberos
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4086ccabdaf0c66581957f6351b16f8b111fa0b344941117af25f097387d87b3
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Kerberos

Kerberos è un protocollo di autenticazione a tre livelli basato sull’utilizzo di un servizio di rete di terze parti attendibile denominato centro di distribuzione delle chiavi per verificare l’identità dei computer e fornire connessioni sicure tra i computer attraverso lo scambio di _ticket_. Questi ticket forniscono autenticazione reciproca tra computer o servizi, verificando che abbiano l’autorizzazione per accedere l’uno all’altro.

Tableau Server supporta l’autenticazione Kerberos in un ambiente Kerberos di Active Directory, con l’autenticazione per Tableau Server che viene gestita da Kerberos.

**Note**: 

- il supporto Kerberos in Tableau Server è per l’autenticazione utente. Non gestisce autorizzazioni interne e autorizzazioni relative al contenuto di Tableau Server, ad esempio cartelle di lavoro.
- I pool di identità, uno strumento progettato per integrare e supportare ulteriori opzioni di provisioning degli utenti e di autenticazione di cui potresti aver bisogno nella tua organizzazione, supportano solo l’autenticazione OpenID Connect (OIDC). Per ulteriori informazioni, consulta [Provisioning e autenticazione degli utenti tramite pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm).

## Funzionamento di Kerberos

Quando configuri Tableau Server per Kerberos in un ambiente Active Directory (AD), il controller di dominio AD funge anche da centro di distribuzione delle chiavi di Kerberos ed emette ticket granting ticket agli altri nodi del dominio. Gli utenti autenticati dal centro di distribuzione delle chiavi non devono eseguire un’ulteriore autenticazione per la connessione a Tableau Server.

Di seguito è riportato un diagramma del flusso di lavoro di autenticazione.

![Diagramma che illustra il processo di autenticazione per un utente di Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/1ball.png" alt="Cerchio blu con un numero 1 di colore bianco al centro."></td><td>L’utente accede al dominio Active Directory.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="Cerchio blu con un numero 2 di colore bianco al centro."></td><td>Il centro di distribuzione delle chiavi di Kerberos autentica l’utente e invia un ticket granting ticket (TGT) al computer dell’utente.</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/3ball.png" alt="Cerchio blu con un numero 3 di colore bianco al centro."></td><td>L’utente si connette a Tableau Server in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o in un browser Web.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/4ball.png" alt="Cerchio blu con un numero 4 di colore bianco al centro."></td><td><p>Tableau Server autentica l’utente.</p></td></tr></tbody></table>

## Altri articoli in questa sezione