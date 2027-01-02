---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 899172816dc2031c2f202ecedef09c9996bde33ad52d47f512e537943d37c1ea
title: Service des fichiers client Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7a0c37cb690332ad7b161f91bfa05b1a1c66bdd92fda0a29c5f4a93e916c83b
description: Understand the Tableau Server Client File Service (CFS).
---
[Passer au contenu principal](#main-content)

# Service des fichiers client Tableau Server

Le service CFS (Client File Service (ou service des fichiers client)) stocke et distribue les fichiers dont TSM a besoin (par exemple certificats, fichiers de personnalisation, etc.). Les fichiers téléchargés et gérés par le Service des fichiers client sont renommés et obfusqués avant d’être distribués dans tout le déploiement. Ce processus paramètre également les attributs de fichier requis par les services Tableau. Par conséquent, les fichiers ne sont pas mappés à un seul emplacement de fichier sur le système de fichiers. Assurez-vous de disposer d’une sauvegarde externe de tous les fichiers gérés par CFS.

Les dossiers suivants sont gérés par le service CFS :

- Fichier de certificat SAML
- Fichier de clé SAML
- Fichier de métadonnées du fournisseur d’identités SAML
- Fichier OpenID.static.file
- Fichier Kerberos.keytab
- Fichier keytab LDAP Kerberos
- Fichier de configuration LDAP Kerberos
- Fichier de certificat SSL mutuel
- Fichier de révocation SSL mutuel
- Fichier de personnalisation du logo d’en-tête
- Fichier de personnalisation du logo de connexion
- Fichier de personnalisation du logo compact

Les fichiers suivants ne sont pas gérés ou distribués par le service CFS :

- Fichiers SSL externes. Les fichiers de certificats et de clés pour SSL externe sont stockés et gérés par le service de coordination. Vous n’avez pas besoin de distribuer manuellement ces fichiers.
- Fichiers SSL pour le magasin d’identités LDAP externe. Vous devez distribuer manuellement le fichier de certificat SSL à chaque nœud du groupement. Consultez [Configurer le réseau chiffré vers le magasin d’identités externe LDAP](https://help.tableau.com/current/server-linux/fr-ca/config_encrypt_ldap.htm).

Le service des fichiers client fonctionne en grande partie comme le stockage de fichiers pour les fichiers dont les services métier ont besoin. Par défaut, CFS est uniquement installé sur le nœud initial de votre installation Tableau Server. Pour configurer CFS pour la haute disponibilité, nous vous recommandons de configurer une instance de CFS sur chacun des nœuds où vous déployez le service de coordination.

Dans un groupement, en cas de défaillance du nœud qui exécute votre seule instance CFS, tous les fichiers gérés par CFS seront perdus et vous devrez remplir à nouveau ces fichiers en réimportant les certificats et les images personnalisées, et en apportant les modifications de configuration associées.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Client File Service n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Client File Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus CFS? Rien, tant qu’au moins un processus CFS fonctionne dans le groupement. Le contrôleur redirige les demandes de transfert vers l’autre processus CFS opérationnel.

Les processus défaillants du service des fichiers client redémarrent automatiquement dès lors que l’intégrité de l’ordinateur lui-même n’est pas compromise.