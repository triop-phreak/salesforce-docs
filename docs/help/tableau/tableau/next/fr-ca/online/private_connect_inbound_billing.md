---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e78e4d1a0cc6745cdfffad99f48dbc5c6ee9b4439e041330770fe8177c05ee42
title: Facturation de la connexion privée entrante
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/private_connect_inbound_billing.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/private_connect_inbound_billing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3833ef4ccd604afdd7def832eecd2a6d1739cc127cce0d1db8976a5c3f54ddcb
description: L’utilisation des données de la connexion privée est mesurée et facturée en fonction du volume de données qui transite par cette connexion
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Facturation de la connexion privée entrante

## Utilisation et facturation

L’utilisation des données de la connexion privée est mesurée et facturée en fonction du volume de données qui transite par cette connexion. AWS publie les métriques d’utilisation du point de terminaison dans CloudWatch, qui assure le suivi du trafic entrant et sortant transitant par votre point de terminaison VPC. Tableau établit la facturation en fonction de ce trafic agrégé.

Pour plus d’informations sur l’utilisation ou la tarification, ou si vous souhaitez ajouter une connexion privée à votre environnement, contactez votre gestionnaire de compte Tableau.