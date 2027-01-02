---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4f8b9e2368a0b7ab3a785a5fb9ce74902f3352e01cd92ab0ee8ea3d74ea7f53
title: La sécurité dans le Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_security.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31de698c254bc59f7259f49b0e34e2f346e389acc7d90d29ec8f267baa403f24
description: Overview of security features in Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# La sécurité dans le Cloud

Tableau comprend que les données constituent l’un des actifs les plus stratégiques et les plus importants dans une organisation. En matière de gestion des données de nos clients, nous considérons la sécurité et la vie privée comme de la plus haute importance. Les fonctionnalités de sécurité de niveau entreprise de Tableau gèrent la sécurité opérationnelle, celle des utilisateurs, des applications, du réseau et des données.

Pour en savoir plus, consultez les ressources suivantes sur le site Web de Tableau ([https://www.tableau.com](https://www.tableau.com)) :

- Livre blanc [La sécurité dans le cloud avec Tableau Cloud](http://www.tableau.com/fr-fr/learn/whitepapers/tableau-online-security-cloud).
- [Conseils pour Tableau Cloud : liste de contrôle de sécurité pour la publication des données dans le cloud](https://www.tableau.com/fr-fr/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

Si vous vous connectez à Tableau Cloud à l’aide des informations d’identification TableauID, vous pouvez les utiliser pour vous connecter au site Web de Tableau.

## Sécurité opérationnelle

L’infrastructure de Tableau Cloud est hébergée dans un centre de données compatible SAS-70 qui offre de nombreux contrôles et garde-fous pour protéger les données des clients.

Vos données vous appartiennent, même lorsqu’elles sont stockées dans Tableau Cloud. Seuls vos utilisateurs autorisés ont accès aux données et aux classeurs stockés dans Tableau Cloud. Le personnel de Tableau et les autres clients Tableau n’y ont pas accès.

Tableau peut accéder à des métriques liées à l’utilisation des systèmes, à l’état des comptes et aux performances et les surveiller.

## Sécurité utilisateur

Les seules personnes qui ont accès à votre site et à votre contenu sont les utilisateurs que les administrateurs de site ou les administrateurs Cloud ajoutent explicitement. Si un utilisateur n’est plus autorisé dans votre système, supprimez simplement son compte pour révoquer l’accès à Tableau Cloud et à votre contenu qui y est stocké.

Tableau Cloud applique un délai d’expiration de session d’utilisateur inactif de 2 heures. Cela signifie que les utilisateurs doivent se ré-authentifier après une période de 2 heures d’inactivité dans Tableau Cloud. La valeur de délai de session inactive est un paramètre système qui ne peut pas être modifié.

### Compte Tableau

Votre compte Tableau fournit une authentification sécurisée et unifiée au site Web et aux services de Tableau.

Voici quelques fonctionnalités relatives à la sécurité des comptes Tableau :

- La connexion des utilisateurs est sécurisée par HTTPS.
- Après plusieurs tentatives infructueuses de connexion, les comptes sont verrouillés pendant une période.
- Afin de vérifier l’identité des utilisateurs, ce sont ces derniers qui valident leur compte.
- Les mots de passe sont stockés en utilisant une protection cryptographique. Les employés et les sous-traitants Tableau n’ont pas accès aux mots de passe en texte clair.
- L'authentification multifacteur (MFA) peut être activée pour les comptes qui utilisent l'authentification Tableau.

Les administrateurs de site Tableau Cloud et les administrateurs Cloud ont la possibilité d’utiliser le fournisseur d’identité de votre entreprise pour améliorer le contrôle et le confort des utilisateurs. Pour plus d’informations, voir [Authentification](https://help.tableau.com/current/online/fr-fr/security_auth.htm) et [Authentification Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_auth.htm).

### Rôles et autorisations

Un rôle est un ensemble d’autorisations appliqué à un projet, un classeur, une vue ou une source de donnée pour gérer l’interaction avec l’utilisateur. Une large gamme d’autorisations spécifiques est disponible pour chaque actif : afficher, créer, modifier, supprimer, etc.

## Sécurité du réseau

**Important :** à compter de la version 2025.2 (Tableau Desktop), de la version 2025.3 (Tableau Server) et de juin 2025 (Tableau Cloud), Tableau utilise OpenSSL 3.4.x et la sécurité de niveau 2.La sécurité de niveau 2 nécessite des clés de 2 048 bits ou plus.Les clés de sécurité existantes de niveau 1 ne fonctionneront plus et vous devrez générer et déployer une nouvelle paire de clés.Si vous avez généré des clés de 2 048 bits au minimum comme recommandé, aucune action n’est nécessaire.Pour plus d’informations, sur la génération de clés, consultez [Générer une clé SSL](https://help.tableau.com/current/server/fr-fr/ssl_cert_create.htm#generate-a-key) dans l’aide de Tableau Server.

Toutes les communications entre les utilisateurs et Tableau Cloud sont chiffrées à l’aide de SSL pour sécuriser la transmission de données. Tableau Cloud prend en charge le protocole TLS 1.2 et les versions ultérieures. Pour plus d’informations sur la prise en charge de TLS, consultez la [Communauté Tableau](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12). Différentes techniques de chiffrement garantissent la sécurité des communications entre le navigateur, le serveur et le référentiel. De plus, Tableau Cloud ne prend pas en charge HTTP/1.0 après la migration vers [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce. Les clients doivent utiliser HTTP/1.1 ou supérieur pour des performances et une sécurité améliorées. Enfin, Tableau dispose de nombreux mécanismes intégrés pour aider à lutter contre l’usurpation, le piratage et les attaques d’injection SQL. Il effectue des tests actifs des nouvelles menaces et y répond grâce à des mises à jour mensuelles.

## Sécurité des applications

L’environnement de Tableau Cloud est hébergé dans une configuration multi-locataires qui séparent les utilisateurs, les données et les métadonnées des différents clients.

### Notifications par e-mail

Tableau utilise les fonctions DMARC (Domain-based Message Authentication, Reporting, and Conformance) pour améliorer la sécurité des e-mails. DMARC, un système de validation des e-mails qui protège à la fois les expéditeurs et les destinataires des e-mails contre le spam, le phishing et l’usurpation d’identité, fonctionne avec les protocoles SPF (Sender Policy Framework) et DKIM (DomainKeys Identified Mail) pour indiquer aux serveurs de messagerie comment gérer les e-mails non authentifiés. Par exemple, DMARC empêche les expéditeurs non autorisés d’envoyer des e-mails qui prétendent faussement provenir de Tableau, protégeant ainsi les utilisateurs avec des e-mails de notifications Tableau approuvés et envoyés de manière fiable.

DMARC est activé par défaut pour toutes les notifications par e-mail Tableau, y compris les invitations à Tableau Cloud Manager et à des sites, les métriques, les alertes basées sur les données, les échecs d’actualisation, etc.

## Sécurité des données

Tableau Cloud élimine le besoin d’implémenter des VPN ou des tunnels dans votre environnement d’entreprise. Il est possible de capturer de nombreuses sources de données en tant qu’extraits, puis de les actualiser régulièrement. Pour utiliser les actualisations automatiques, vous devez intégrer les informations d’identification dans les informations de connexion pour la source de données. Pour les sources de données Google et Salesforce.com, vous pouvez intégrer des informations d’identification sous la forme de jetons d’accès OAuth 2.0.

Pour définir d’autres éléments de sécurité dans vos classeurs et vos sources de données, ajoutez des filtres utilisateurs et de sources de données. Tableau fournit également une fonctionnalité de filtre utilisateur qui peut activer la sécurité des données au niveau des lignes à l’aide du nom d’utilisateur, du groupe ou du nom complet de l’utilisateur actuel. Les filtres utilisateur vous permettent de définir un filtre sur vos données en fonction de l’identité de la personne qui les consulte. Par exemple, le directeur commercial Ouest pourrait consulter les résultats des ventes de l’Ouest, mais pas des autres régions. Vous définissez les filtres utilisateurs lors de la publication de classeurs et de sources de données à partir de Tableau Desktop.

Pour plus d’informations sur les alternatives que vous pouvez utiliser pour implémenter la sécurité au niveau des lignes dans Tableau, consultez [Présentation des options de sécurité au niveau des lignes dans Tableau](https://help.tableau.com/current/online/fr-fr/rls_options_overview.htm).

### Conformité à la loi HIPAA

Tableau Cloud est conforme à la loi HIPAA (Health Information and Portability Accountability Act) et peut être fourni conformément à la loi HIPAA pour répondre aux besoins des utilisateurs des soins de santé et des sciences de la vie. Pour plus d’informations, consultez le livre blanc « Tableau Cloud et la règle de sécurité HIPAA » sur le site [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau).

### Conformité PCI-DSS

Tableau Cloud est conforme à la norme PCI-DSS (Payment Card Industry Data Security Standard) 4.0. La conformité PCI-DSS de Tableau repose sur le modèle de responsabilité partagée. Ce modèle exige que Tableau Cloud, le fournisseur de services et les clients assument leurs propres responsabilités dans le cadre de ce modèle pour que l’environnement soit entièrement conforme à la norme PCI-DSS. Pour plus d’informations sur l’engagement et les responsabilités de Tableau Cloud, et sur les principales considérations à prendre en compte dans le modèle de responsabilité partagée pour être pleinement conforme, consultez le billet de blog [Assurer la sécurité des données des paiements et des titulaires de carte grâce à la conformité PCI-DSS pour Tableau Cloud](https://www.tableau.com/fr-fr/blog/tableau-cloud-pci-dss-compliant) et le « Livre blanc PCI DSS de Tableau Cloud » (EN) sur le site [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau).

## Emplacement des données

Tableau Cloud est hébergé sur [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce.

Tableau Cloud est structuré de manière à ce que vous puissiez choisir la région de stockage de votre site et de ses données. En tant que nouveau client, vous pouvez sélectionner l’une des régions suivantes lors du processus de configuration du site : 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">Territoire</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Zone géographique</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asie</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asie-Pacifique</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Australie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Inde</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indonésie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Japon</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Singapour</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Corée du Sud</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europe</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europe</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Allemagne</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Suisse</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">R-U</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Amérique du Nord</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Canada</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Québec</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">USA-Est</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Virginie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">USA-Ouest</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Oregon</td></tr></tbody></table>

Si nécessaire, vous pouvez migrer votre site existant vers une autre région tout au long du processus de migration de site. Contactez votre responsable de compte commercial Tableau pour demander cette modification.

Votre site est régulièrement sauvegardé dans la région sélectionnée. Vous pouvez vérifier l’emplacement de votre site en vous connectant à Tableau Cloud, en notant le nom d’hôte au début de l’URL, puis en le comparant à la colonne **Emplacement du site** dans [Adresses IP pour l’autorisation du fournisseur de données](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm#safelist). Par exemple, les URL commençant par **10ax**, **10ay**, **10az**, **us-west-2b**, **prod-uswest-c** correspondent à la région Ouest des États-Unis - Oregon. Les données correspondant à un site de la région USA-Ouest Oregon sont stockées et sauvegardées dans l’Oregon.

- Pour demander un nouveau site, consultez la page produit de [Tableau Cloud](https://www.tableau.com/fr-fr/products/cloud-bi).
- Pour plus d’informations sur le calendrier de maintenance de Tableau Cloud, consultez [Maintenance système de Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_maintenance_schedule.htm).

## Voir également

[Mettre les données à jour](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[Connexions OAuth](https://help.tableau.com/current/online/fr-fr/protected_auth.htm)

[Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm)

[Fonctionnement de l’authentification SAML](https://help.tableau.com/current/online/fr-fr/saml.htm)

[Filtrage des utilisateurs](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#publish_userfilters.htm) (Aide de Tableau)