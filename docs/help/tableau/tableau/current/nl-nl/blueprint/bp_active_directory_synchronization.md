---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3832c7da062c1437d8c654a2236ae4b8593ccefa0bd0df37d0a059557cfdfd63
title: Gebruikersinrichting en groepssynchronisatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eeba2faf819c39be96153933eb4cd47823cbde2559dff600cf45f5906cc373bb
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikersinrichting en groepssynchronisatie

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

## Tableau Server

Als u Active Directory-verificatie gebruikt, moet u alle Active Directory-groepen regelmatig synchroniseren via het tabblad Algemeen van de pagina Instellingen voor de server. Als u Tableau Server op Linux draait, wordt de externe directorycommunicatie geconfigureerd en beheerd met een LDAP-identiteitenarchief. In de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen ([Windows](https://help.tableau.com/current/server/nl-nl/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/groups_globalsync.htm)).

## Tableau Cloud

U kunt het toevoegen of verwijderen van gebruikers uit Tableau Cloud of het toevoegen of verwijderen van leden uit groepen automatiseren met behulp van uw identiteitsprovider (IdP). Tableau Cloud IdP-gebruikersbeheer maakt gebruik van de System for Cross-domain Identity Management (SCIM)-standaard, een open standaard voor het automatiseren van de uitwisseling van gebruikersidentiteitsgegevens. Okta- en OneLogin-IdP's worden momenteel ondersteund voor SCIM. Zie [Gebruikersbevoegdheden en groepssynchronisatie automatiseren via een externe identiteitsprovider](https://help.tableau.com/current/online/nl-nl/scim_config_online.htm) voor meer informatie.