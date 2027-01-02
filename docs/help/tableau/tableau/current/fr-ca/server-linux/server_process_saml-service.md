---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0aca7507b010bc7d38c0d748c36d56376b4998edb4cae2a97c0d3b812db27ae7
title: Service SAML Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a1bbfede5b20ebacb06bf60f2dcdaf46bdc062c6f0623fc2075362ad9d150f5
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Passer au contenu principal](#main-content)

# Service SAML Tableau Server

Pour les installations Tableau Server sur lesquels SAML spécifique au site est activé, il y aura également une instance du service SAML s’exécutant sur chaque nœud configuré avec le serveur d’applications. Ce service est configuré automatiquement lorsque SAML spécifique à un site est activé sur le serveur.

- Dans la version 2023.1.x et ultérieure, le service SAML sur Tableau Server ne s’affiche pas tant que le SAML du site n’est pas activé.
- Dans la version 2022.3.x et les versions antérieures, le service SAML sur Tableau Server est affiché comme étant arrêté à moins que le SAML du site ne soit activé.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  SAML Service n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  SAML Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Si ce processus échoue, les utilisateurs ne sont plus capables de se connecter à Tableau Server si la demande de l’utilisateur est dirigée vers un serveur d’applications sur ce nœud. Comme les autres processus, en cas de défaillance d’un nœud contenant le service SAML, le processus défaillant devrait redémarrer automatiquement dans un délai de quelques secondes.