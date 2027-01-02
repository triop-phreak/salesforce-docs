---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f3db46eb75b6530b367f7379a25b66a0c49eb1649e10e2d64ac28b07895046e
title: Tentative d’échange du billet à partir de la mauvaise adresse IP
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a719f772784a92a645b134f7891fa5d1350530da506ec43eab854e32dba52674
description: Resolve ticket redemption issues from the wrong IP address.
---
[Passer au contenu principal](#main-content)

# Tentative d’échange du billet à partir de la mauvaise adresse IP

Lorsque vous avez configuré Tableau Server pour une authentification de confiance, vous pouvez rencontrer des problèmes lors de l’utilisation du billet.

Ce problème peut se produire lorsque Tableau Server est configuré pour appliquer la correspondance des adresses IP client. Étant donné que l’adresse IP du navigateur Web du client n’est pas prise en compte par défaut lors de l’utilisation du billet, assurez-vous que l’adresse IP du navigateur Web du client qui est envoyée dans la requête POST à Tableau Server est la même que lorsque le navigateur tente de récupérer la vue intégrée.

Par exemple, dans la figure de l’authentification de confiance, si la [requête POST de l’étape 3](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth.htm) envoie le paramètre `client_ip=74.125.19.147`, alors la [requête GET de l’étape 5](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth.htm) doit provenir de la même adresse IP.

Pour plus d’informations, consultez [Facultatif : Configurer la mise en correspondance des adresses IP client](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_optional.htm) pour savoir comment configurer Tableau Server de sorte à appliquer la mise en correspondance d’adresses IP client.