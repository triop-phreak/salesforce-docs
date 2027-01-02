---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd2fb6213a25d0e76d5aa75d33208757e8e160dd4df3ee3301d2b17c589a10e0
title: Utilizzo di SAML SSO con la delega del database Kerberos
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d14844e53a9b2dfe3cf1e8758f03aff281d13d3f4c60cdada971b20ac4bdf92
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Utilizzo di SAML SSO con la delega del database Kerberos

In un ambiente Windows Active Directory (AD) puoi abilitare SAML Single Sign-On (SSO) su Tableau Server, insieme alla delega del database Kerberos. Questo consente agli utenti autorizzati di accedere direttamente a Tableau Server, nonché ai dati sottostanti definiti nelle loro cartelle di lavoro e origini dati pubblicate.

## Panoramica del processo

![Immagine concettuale dell’autenticazione in Tableau Server tramite SAML e dell’accesso ai dati sottostanti tramite Kerberos](/tableau/current/it-it/server-linux/it-it/Img/saml-auth-kerb-db-delegation.png "Immagine concettuale del funzionamento di SAML con Kerberos")

In uno scenario tipico:

1. Uno dei tuoi analisti Tableau pubblica una dashboard su Tableau Server. Questa dashboard contiene una connessione a un cluster Hadoop, ad esempio, configurato per accettare le credenziali Kerberos.
    
    L’autore della cartella di lavoro invia quindi un collegamento ai colleghi per la revisione.
2. Quando un collega fa clic sul collegamento, Tableau Server autentica l’utente tramite il processo SSO SAML. Guarda poi lo schema di autorizzazione dell’utente e, se è consentito, utilizza il keytab di Tableau Server per accedere al database sottostante per conto dell’utente. In questo modo la dashboard viene popolata con i dati Hadoop che l’utente è autorizzato a vedere.

## Configura Tableau Server per SAML con Kerberos

L’utilizzo di SAML con Kerberos funziona in modo sistematico quando completi i processi in modo da abilitarli separatamente:

1. Configura Tableau Server per SAML, come descritto in [Configurare SAML a livello di server](https://help.tableau.com/current/server-linux/it-it/config_saml.htm).
2. Configura Tableau Server e i database sottostanti in modo che accettino le credenziali Kerberos, come descritto in [Attivare la delegazione Kerberos](https://help.tableau.com/current/server-linux/it-it/kerberos_delegation.htm) e negli articoli correlati.