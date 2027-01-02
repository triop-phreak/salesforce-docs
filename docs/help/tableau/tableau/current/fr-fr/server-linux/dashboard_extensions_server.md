---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4f7a6df67b5506176a780eefe9f19d9bed1a4f7b82679d9c10734d76c496344
title: Gérer les extensions de tableau de bord et de visualisation dans Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/dashboard_extensions_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/dashboard_extensions_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1623efc7af1e61caf258832d11b0617046b9c0095da25a612174c91d4d5675a7
description: Manage dashboard and viz extensions on Tableau Cloud or Tableau Server, including trusted and safe-listed extensions.
---
[Passer au contenu principal](#main-content)

# Gérer les extensions de tableau de bord et de visualisation dans Tableau Server

Les extensions Tableau sont des applications Web qui permettent d’étendre les analyses fournies dans un classeur Tableau. Les extensions s’intègrent de manière transparente pour interagir avec le reste du classeur Tableau à l’aide de [l’API Extensions de Tableau](https://tableau.github.io/extensions-api).

Les extensions de tableau de bord s’exécutent dans des zones personnalisées du tableau de bord et peuvent interagir avec le reste du tableau de bord. Les extensions de tableau de bord permettent aux utilisateurs d’interagir avec d’autres applications directement dans Tableau. Les extensions de visualisation s’exécutent dans les feuilles de calcul et donnent aux utilisateurs la possibilité d’utiliser des types de visualisation personnalisés. Les utilisateurs de Tableau accèdent aux extensions de tableau de bord en tant qu’objets de tableau de bord et accèdent aux extensions de visualisation par le biais de la fiche Repères de la feuille de calcul.

**Remarque :** les administrateurs de serveur ont la capacité d’activer les extensions de tableau de bord et de visualisation sur le serveur, ou de bloquer l’exécution d’extensions spécifiques. Les administrateurs peuvent ajouter des extensions à la liste d’autorisations et contrôler le type de données auquel les extensions peuvent accéder. L’administrateur de serveur peut également configurer si les utilisateurs du site voient les invites lorsqu’ils ajoutent ou affichent des extensions. Les administrateurs de serveur ont également la possibilité de bloquer l’utilisation d’extensions spécifiques sur tous les sites. Pour des informations sur la sécurité des extensions et les options de déploiement recommandées, consultez [Sécurité des extensions - Meilleures pratiques de déploiement](https://help.tableau.com/current/server-linux/fr-fr/security_extensions.htm)

Pour plus d’informations sur l’utilisation d’extensions de tableau de bord dans Tableau, consultez [Utiliser les extensions de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_extensions.htm).  

Pour plus d’informations sur l’utilisation des extensions de visualisation, consultez [Ajouter des extensions de visualisation à votre feuille de calcul](https://help.tableau.com/v0.0/pro/desktop/fr-fr/viz_extensions.htm).

Vous recherchez Tableau Cloud ? Consultez [Gérer les extensions de tableau de bord dans Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dashboard_extensions_server.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").[](https://help.tableau.com/current/online/fr-fr/dashboard_extensions_server.htm "Ouvre la rubrique dans un nouvel onglet de navigateur")

## Avant d’exécuter des extensions dans Tableau Server

Les extensions sont une plate-forme ouverte, mais il faut généralement prendre en compte deux normes :

- Les extensions Tableau approuvées, à savoir des extensions qui ont été spécifiquement examinées et déployées sur des hôtes gérés par Tableau. Ces extensions incluent des solutions créées et gérées par Tableau, des solutions créées par des partenaires Tableau Exchange et déployées avec le service de vérification et d’hébergement de Tableau, et des solutions hébergées dans l’environnement protégé de nos anciennes extensions en mode sandbox.
- Les extensions réseau, qui sont des extensions hébergées sur un hôte tiers. Les extensions réseau peuvent être utiles lorsque les développeurs choisissent de gérer la livraison de leurs extensions sans l’intervention de Tableau. Il s’agit notamment d’extensions que les partenaires gèrent directement pour fournir un meilleur support de production, les extensions hébergées et déployées sur votre propre réseau local, ou encore les extensions qui nécessitent une communication avec des services tiers extérieurs à Tableau. Les extensions réseau disposent d’un accès complet au Web.

**Remarque :** Tableau prend en charge l’intégration avec Salesforce Einstein Discovery via l’extension de tableau de bord Einstein Discovery. Il s’agit d’une extension spéciale qui a accès aux données de Salesforce.com et qui est autorisée par défaut. Elle n’est pas considérée comme une extension réseau ni une extension en mode sandbox. Pour plus d’informations sur l’intégration d’Einstein Discovery, consultez [Notes de version de Tableau Serveur](https://help.tableau.com/current/server-linux/fr-fr/whatsnew_server.htm#2021-1-einstein-predictions).

### Extensions Tableau approuvées

Depuis la version 2025.3, les extensions Tableau approuvées représentent le sous-ensemble des extensions de Tableau Exchange ayant été approuvées pour utilisation. Les extensions approuvées sont hébergées sur les hôtes Tableau et sont nécessaires pour limiter la communication entre les utilisateurs, les clients et Tableau. Ces extensions ont été testées pour les communications réseau et soumises à des analyses de vulnérabilités avant déploiement. Cette norme d’extension est utilisée pour fournir un accès à gouvernance renforcée aux extensions. Cette norme comprend :

- Les extensions en mode sandbox sont hébergées par Tableau et utilisent les normes W3C, telles que Content Security Policy (CSP), pour s’assurer que l’extension ne peut pas passer d’appels réseau en dehors de l’hôte Tableau en mode sandbox. Une extension en mode sandbox peut interroger des données, mais l’environnement sandbox bloque explicitement la communication de ces données ailleurs. Les extensions en mode sandbox sont prises en charge dans Tableau 2019.4 et versions ultérieures. Par défaut, les extensions en mode sandbox sont autorisées à s’exécuter si les extensions sont activées pour le site.
- Les extensions créées par Tableau sont des solutions développées et gérées activement par l’équipe de développement de Tableau. Les extensions créées par Tableau sont explicitement conçues pour diriger les communications vers le client utilisateur, plutôt que pour interroger les données utilisateur. Par leur conception même, elles limitent le risque d’exfiltration et de rétention des données. Les extensions créées par Tableau sont également soumises aux normes SDLC (Software Development Life Cycle) de Salesforce. Par défaut, ces extensions sont autorisées à s’exécuter si les extensions sont activées pour le site.
- Les extensions créées par des partenaires de confiance Tableau sont des solutions développées et gérées activement par des partenaires Tableau et Salesforce accrédités qui contribuent à Tableau Exchange. Les développeurs Tableau valident ces solutions tierces par des tests manuels avant leur déploiement en tant qu’extensions Tableau approuvées. Les développeurs Tableau procèdent à des tests fonctionnels et de de communications réseau, ainsi que des analyses du code automatisées des extensions avant leur déploiement sur un hôte Tableau dédié. Les extensions créées par des partenaires de confiance Tableau peuvent être activées par votre administrateur Tableau.

### Extensions réseau

Les extensions réseau sont des applications Web qui peuvent être exécutées sur tout ordinateur configuré comme serveur Web, notamment les ordinateurs locaux, les ordinateurs de votre domaine et les services Web tiers. Les extensions réseau pouvant être hébergées sur des serveurs tiers et accéder aux données du classeur, il est conseillé d’autoriser uniquement les extensions auxquelles vous faites confiance. Voir [Tester la sécurité des extensions réseau](#Test).

### Paramètres par défaut des extensions

Les administrateurs peuvent utiliser les paramètres des extensions sur Tableau Server pour contrôler et limiter les extensions autorisées à s’exécuter.

- Par défaut, les extensions peuvent s’exécuter, sauf si elles sont explicitement désactivées. Cette fonction est gérée par l’administrateur de serveur sur tous les sites ou peut être désactivée pour un site donné par l’administrateur de site.
- Nous vous recommandons d’autoriser l’utilisation des extensions Tableau approuvées. Par défaut, les extensions en mode sandbox et les extensions créées par Tableau sont activées si les extensions sont activées pour le site. Les extensions créées par des partenaires de confiance Tableau peuvent être activées par l’administrateur.
- Par défaut, aucune extension réseau n’est autorisée, sauf si elle a été explicitement ajoutée à la liste autorisée. Seules les extensions utilisant le protocole HTTPS sont autorisées, ce qui garantit un canal sécurisé pour l’envoi et la réception de données (la seule exception concerne `http://localhost`). Certaines extensions nécessitent des autorisations de données complètes (accès aux données sous-jacentes). Ces extensions ne peuvent pas s’exécuter sur Tableau Server sauf si vous ajoutez explicitement l’extension à la liste autorisée et autorisez l’extension à accéder aux données complètes.

## Contrôler l’utilisation des extensions

Les administrateurs de serveur peuvent contrôler un paramètre global autorisant les extensions pour tous les sites sur le serveur. Les administrateurs de serveur peuvent également placer des extensions, y compris des extensions en mode Sandbox, sur une liste de blocage globale pour les empêcher de s’exécuter (voir [Bloquer des extensions spécifiques](#Block)). Par défaut, toutes les extensions en mode sandbox sont activées sur le serveur, mais les administrateurs du site peuvent choisir de remplacer le paramètre par défaut et interdire les extensions en mode sandbox pour le site.

### Modifier le paramètre global d’activation des extensions sur le serveur

1. Pour modifier ce paramètre pour le serveur, allez à Gérer tous les sites > Paramètres > Extensions. Si le serveur n’a qu’un seul site, les contrôles globaux apparaissent sur la page Paramètres du site.
2. Sous Extensions de tableau de bord et de visualisation, sélectionnez ou désélectionnez la case à cocher Autoriser l’exécution d’extensions sur ce serveur. Si cette option n’est pas sélectionnée, les extensions ne sont pas autorisées à s’exécuter. Ce paramètre global a priorité sur le paramètre Autoriser l’exécution d’extensions sur ce site pour chaque site.

### Modifier les paramètres par défaut d’un site

Les administrateurs de serveur peuvent contrôler s’il faut activer les extensions pour le site et autoriser les extensions Tableau approuvées sur le site. En d’autres termes, si les extensions sont activées sur le serveur, les paramètres par défaut du site autorisent les extensions en mode sandbox et les extensions créées par Tableau sur le site, à condition que les extensions ne soient pas spécifiquement bloquées sur le serveur. Les paramètres par défaut du site autorisent l’exécution des extensions réseau lorsqu’elles figurent sur la liste autorisée du site. Il est possible d’ajouter explicitement n’importe quelle extension à la liste autorisée, ce qui permet ensuite d’utiliser cette extension sur le site.

1. Pour modifier ces paramètres pour le site, allez à Paramètres > Extensions.
2. Sous Extensions de tableau de bord et de visualisation, configurez ces options :
    
    - Autoriser l’exécution des extensions sur ce site
    - Autoriser l’exécution des extensions approuvées sur ce site

Les administrateurs de serveur peuvent ajouter des extensions à la liste autorisée ou en supprimer. Lorsque vous ajoutez une extension à la liste autorisée, vous pouvez configurer les autorisations nécessaires pour que l’extension puisse accéder (si nécessaire) aux données complètes. Consultez [Ajouter des extensions à la liste autorisée et configurer l’extension](#Add).

## Utilisation de la liste autorisée

Utilisez la liste autorisée pour autoriser l’exécution d’extensions spécifiques sur un site. La liste autorisée est principalement utilisée pour les extensions réseau. À la différence des extensions Tableau approuvées, qui sont distribuées à partir d’hôtes Tableau connus et autorisées à s’exécuter par défaut, les extensions réseau ne sont pas autorisées sauf si elles ont été explicitement ajoutées à la liste autorisée. La liste autorisée vous permet également de contrôler si les utilisateurs sont invités à accorder l’autorisation d’exécuter l’extension et si l’extension a accès aux données complètes (données sous-jacentes) du classeur.

Par défaut, les extensions de Tableau approuvées sont autorisées à s’exécuter, ce qui inclut les extensions en mode sandbox le et les extensions créées par Tableau. Vous n’avez pas besoin de les ajouter à la liste autorisée, sauf si les paramètres par défaut ont changé et que les extensions ne sont plus autorisées. Il en va de même pour les extensions créées par des partenaires de confiance Tableau : si elles sont autorisées, vous n’avez pas besoin de les ajouter explicitement à la liste d’autorisations.

### Identification de l’URL d’une extension

En tant qu’application Web, une extension est associée à une URL. Vous utilisez cette URL pour tester et vérifier l’extension. Vous pouvez également utiliser l’URL pour ajouter l’extension à la liste d’autorisations afin d’autoriser l’accès aux données complètes, ou à la liste de blocage si vous souhaitez interdire tout accès.  
Pour autoriser les extensions réseau ou d’autres extensions, vous devez trouver l’URL de l’extension, puis l’ajouter à la liste autorisée. En ajoutant l’URL à la liste autorisée, vous approuvez la communication avec l’application Web. Il existe plusieurs façons de déterminer l’URL de l’extension.  

#### Depuis Tableau Exchange  

Si vous utilisez une extension que vous avez téléchargée depuis Tableau Exchange, vous pouvez trouver l’URL de l’extension sur la page des listes Exchange. Ouvrez la vignette de l’extension, et sous Spécifications techniques, recherchez l’URL sous le titre Hébergé sur.

![Une vignette Tableau Exchange pour une extension indiquant où trouver l’URL hébergée](/tableau/current/fr-fr/server-linux/fr-fr/Img/gallery_ext_url_350x187.png)  

#### Depuis le fichier manifest  

Si vous possédez le fichier manifest de l’extension (`.trex`), un fichier XML qui définit les propriétés de l’extension, vous trouverez l’URL dans l’élément `<source-location>`. Vous pouvez récupérer le fichier manifest en téléchargeant l’extension depuis Tableau Exchange à l’aide de votre navigateur Web. Ouvrez le fichier manifest dans un éditeur de texte.

```

<source-location>
    <url>https://www.example.com/myExtension.html</url>
</source-location>

				
```

#### Identification d’une extension de tableau de bord à l’aide de la boîte de dialogue À propos

Pour les extensions de tableau de bord, vous pouvez trouver l’URL dans les propriétés des extensions qui se trouvent dans le menu contextuel de l’extension de tableau de bord. Dans le menu Plus d’options, cliquez sur À propos.

![Un menu contextuel avec des options telles que À propos de, Recharger, Options de débogage, Flottant, Fixer la largeur, Modifier la largeur, Sélectionner le conteneur de disposition, Désélectionner et Supprimer du tableau de bord.](/tableau/current/fr-fr/server-linux/fr-fr/Img/about_extension_menu_224x217.png)

La boîte de dialogue À propos répertorie le nom de l’extension, l’auteur, le site Web de l’auteur, ainsi que l’URL de l’extension.

![Une boîte de dialogue contenant des détails sur l’extension de l’échantillon de source de données, tels que son URL, son numéro de version et son ID d’instance.](/tableau/current/fr-fr/server-linux/fr-fr/Img/about_extension_url_281x209.png)

### Ajouter des extensions à la liste autorisée et configurer l’extension

Pour autoriser les utilisateurs à accéder aux extensions réseau, ajoutez l’extension à la liste autorisée du site. Par défaut, lorsque vous ajoutez une extension à la liste d’autorisations, l’extension n’a accès qu’aux données résumées (ou agrégées). Vous pouvez également contrôler si les utilisateurs voient ou non une invite leur demandant d’autoriser l’extension à accéder aux données. Vous souhaiterez peut-être ajouter une extension à la liste d’autorisations (par exemple une extension en mode sandbox) pour configurer si les utilisateurs peuvent ou non voir les invites. Lorsque vous masquez les invites aux yeux des utilisateurs, l’extension peut s’exécuter immédiatement.

1. Allez à Paramètres > Extensions.
2. Sous Activer des extensions spécifiques, ajoutez l’URL de l’extension. Consultez [Identification de l’URL d’une extension](#Identify).
    
    **Conseil :** vous pouvez utiliser un point et un astérisque (`.*`) comme caractère générique dans l’URL pour autoriser toutes les extensions dans un certain domaine ou emplacement. Par exemple, pour autoriser toutes les extensions du domaine sous example.com qui utilisent le port 8080, vous devez ajouter l’URL : `https://example.com:8080/.*` . Pour plus d’informations, voir [Utilisation d’expressions régulières dans l’URL de la liste d’autorisations](#RegEx).
3. Choisissez d’Autoriser ou de Refuser l’accès aux données complètes à l’extension.
    
    L’accès aux données complètes désigne l’accès aux données sous-jacentes de la vue, et non seulement aux données résumées ou agrégées. L’accès aux données complètes inclut également des informations sur les sources de données, telles que les noms de la connexion, des champs et des tables. En général, si vous ajoutez une extension à la liste d’autorisations pour pouvoir l’utiliser, vous souhaiterez peut-être aussi autoriser l’accès aux données complètes, si l’extension l’exige. Avant d’ajouter des extensions à la liste d’autorisations, veillez à [Tester la sécurité des extensions réseau](#Test).
4. Choisissez d’Afficher ou de Masquer les Invites utilisateur.
    
    Les utilisateurs voient les invites par défaut lorsqu’ils ajoutent une extension de tableau de bord à un tableau de bord, ou une extension de visualisation à une feuille de calcul, ou lorsqu’ils interagissent avec une vue comportant une extension. L’invite fournit à l’utilisateur des détails sur l’extension et indique si l’extension dispose d’un accès aux données complètes. L’invite donne aux utilisateurs la possibilité d’autoriser ou d’interdire l’exécution de l’extension. Vous pouvez masquer cette invite aux yeux des utilisateurs, dans quel cas l’extension s’exécute immédiatement.

### S’assurer que l’extension dispose des autorisations nécessaires pour accéder au classeur ou à la vue

L’extension d’un tableau de bord ou d’une visualisation a besoin d’accéder aux données visibles dans la vue. Les données visibles sont des données résumées agrégées présentées dans une feuille de calcul ou un tableau de bord. Assurez-vous que le classeur ou la vue peut accorder l’autorisation de télécharger des données résumées. L’extension ne télécharge pas les données. Elle a juste besoin d’une autorisation pour pouvoir interagir avec les données de la vue.

## Bloquer des extensions spécifiques

La stratégie globale par défaut autorise l’utilisation d’extensions dans Tableau. Par défaut, les extensions en mode sandbox et celles créées par Tableau sont autorisées à s’exécuter. Les sites sont autorisés à activer les extensions créées par des partenaires de confiance et toutes les extensions réseau figurant sur la liste autorisée. Les administrateurs de serveur peuvent empêcher l’exécution d’extensions spécifiques en les ajoutant à la liste de blocage du serveur. Si une extension est sur la liste globale bloquée, elle remplace tous les paramètres de l’extension figurant sur la liste d’autorisations d’un site.

1. Pour ajouter une extension à la liste de blocage du serveur, allez à Gérer tous les sites > Paramètres > Extensions. Dans les installations sur un seul site, la liste de blocage se trouve dans la page de paramètres Extensions du site.
2. Sous Bloquer des extensions spécifiques, ajoutez l’URL de l’extension. Consultez [Identification de l’URL d’une extension](#Identify).

### Utilisation d’expressions régulières dans l’URL de la liste d’autorisations

En général, lorsque vous ajoutez une extension à la liste d’autorisations, vous devez utiliser l’URL spécifique de l’extension. Cependant, il peut arriver que vous souhaitiez autoriser plusieurs extensions hébergées à partir des mêmes domaine et emplacement. Dans ce cas, il est pratique d’utiliser un caractère générique dans l’URL. Les paramètres d’extension prennent en charge l’utilisation d’expressions régulières.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 162px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 540px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Expression régulière</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Description</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>.</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un point (.)&nbsp;est un caractère générique qui sert à représenter n’importe quel caractère. Si vous devez spécifier un point (.) dans l’URL au lieu d’un caractère générique, vous pouvez échapper le caractère avec une barre oblique inverse (<code>\.</code>).</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Un astérisque (*)&nbsp;est un quantificateur qui spécifie une ou plusieurs instances du caractère précédent.</td></tr></tbody></table>

Soyez prudent si vous utilisez des caractères génériques pour ne pas rendre la liste autorisée trop permissive et éviter d’autoriser par inadvertance l’accès à des extensions qui devraient être bloquées.

Le tableau suivant montre quelques exemples d’utilisation d’expressions régulières dans l’URL. Notez que ces exemples ne montrent pas le protocole ni l’URL complète de l’extension. Seules les extensions utilisant le protocole HTTPS sont autorisées (à l’exception de http://localhost).

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 242px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 304px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pour spécifier...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Exemple</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Spécifie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plage de domaines</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.*\.example.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tous les sous-domaines sous exemple.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tous les ports</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">example.com:.*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Les extensions sont autorisées à accéder depuis tous les ports sur example.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes les extensions sous domaine, port et chemin</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">example.com:8080/xyz/.*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>L’accès est accordé à toutes les extensions du domaine example.com qui utilisent le port 8080 et qui sont situées dans zyz.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tous les ports pour une plage de domaines</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.*\.example.com:.*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Autorise l’accès aux extensions sur tous les ports de tous les sous-domaines sous example.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Toutes les extensions sous un domaine et un chemin qui correspondent au modèle</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">example.com/t.c/.*</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Permet d’accéder aux extensions exécutées sur exemple.com dans des dossiers qui correspondent au modèle t.c. Par exemple&nbsp;: tic, tac, toc.</td></tr></tbody></table>

## Tester la sécurité des extensions réseau

Les extensions sont des applications Web qui interagissent avec les données dans Tableau en utilisant l’API Extensions. Si vous choisissez d’autoriser des extensions réseau qui ne sont pas directement vérifiées et gérées par Tableau, les utilisateurs doivent être conscients que ces extensions peuvent passer des appels réseau et avoir accès à des ressources sur Internet. Tableau recommande de tester et de comprendre les extensions réseau avant de les déployer en vue d’une adoption à grande échelle.  

### Examiner les fichiers source

Les extensions incluent divers fichiers HTML, CSS et JavaScript, ainsi qu’un fichier manifest XML (\*.trex) qui définit les propriétés de l’extension. Lors de la vérification d’une extension réseau, nous vous recommandons de contacter directement le développeur de l’extension pour obtenir l’accès à l’extension et l’autorisation de la vérifier. Tableau ne distribue pas les fichiers source à d’autres développeurs et ne fournit pas d’accès à ces fichiers.

Si le code d’une extension est disponible publiquement sur GitHub, il peut être examiné ou téléchargé à cet emplacement. Dans le fichier manifest (`*.trex`), vous trouverez l’emplacement ou l’URL de la source indiquant où l’extension est hébergée, le nom de l’auteur et le site Web de l’auteur ou de la société à contacter pour obtenir de l’aide. L’élément `<source-location>` désigne l’URL, l’élément `<author>` spécifie le nom de l’entreprise et le site Web à contacter pour obtenir de l’aide (`website="SUPPORT_URL"`). Le site Web est le lien Obtenir une assistance que l’utilisateur voit dans la boîte de dialogue À propos de l’extension de tableau de bord.

Les extensions référencent des bibliothèques JavaScript externes, telles que la bibliothèque jQuery et les bibliothèques API pour les tiers. Vérifiez que l’URL des bibliothèques externes pointe vers un emplacement approuvé pour la bibliothèque. Par exemple, si l’extension référence la bibliothèque jQuery, assurez-vous que la bibliothèque se trouve sur un site considéré comme standard et sûr.

Toutes les extensions doivent obligatoirement utiliser le protocole HTTPS (`https://`) pour l’hébergement de leurs extensions. Vous devriez examiner les fichiers source de l’extension pour vous assurer que toute référence à des bibliothèques externes utilise également HTTPS ou est hébergée sur le même site Web que l’extension. La seule exception à cette exigence de HTTPS est le cas où l’extension est hébergée sur le même ordinateur que Tableau (`http://localhost`).

Dans la mesure du possible, veillez à comprendre l’action exécutée par le code. Essayez tout particulièrement de comprendre comment le code crée les demandes aux sites externes, et quelles informations sont envoyées dans la demande. Plus particulièrement, vérifiez si les données fournies par l’utilisateur sont validées afin d’éviter les scripts inter-sites.

### Comprendre l’accès aux données

Les extensions Tableau fonctionnent principalement avec les données agrégées résumées présentées dans une feuille de calcul ou un tableau de bord. Toutefois, l’API Extensions de Tableau fournit des méthodes susceptibles d’accéder aux données sous-jacentes lorsque l’extension déclare avoir besoin d’un accès aux données complètes. Ces méthodes peuvent accéder aux noms des tables et des champs actifs de la source de données, aux descriptions résumées des connexions de source de données et aux données sous-jacentes d’une feuille de calcul. Si une extension utilise l’une de ces méthodes dans une vue, le développeur de l’extension doit déclarer que l’extension exige des autorisations pour les données complètes dans le fichier manifest (`.trex`). La déclaration se présente comme suit.

```

<permissions>
   <permission>full data</permission>
</permissions>
```

Tableau utilise cette déclaration pour fournir aux utilisateurs une invite lors de l’exécution en leur donnant l’option d’autoriser cet accès. Si l’extension utilise l’une de ces méthodes, sans déclarer l’autorisation d’accès aux données complètes dans le fichier manifest, l’extension se chargera mais les appels de méthode échoueront.

Pour savoir comment une extension accède aux données depuis le tableau de bord et pour des informations sur les méthodes JavaScript utilisées, consultez [Accès aux données sous-jacentes](https://tableau.github.io/extensions-api/docs/security/trex_data_access) dans l’API Tableau Extensions. Pour mieux comprendre ce que l’extension peut trouver sur les données, vous pouvez utiliser l’exemple d’extension de tableau de bord [DataSources](https://github.com/tableau/extensions-api/tree/master/Samples/Dashboard/DataSources) (disponible dans le [Référentiel Tableau Extensions API GitHub](https://github.com/tableau/extensions-api)) pour voir les données qui sont exposées en cas d’appel de la méthode `getDataSourcesAsync()`.

### Tester l’extension dans un environnement isolé

Si possible, Tableau recommande de tester l’extension dans un environnement isolé de votre environnement de production et des ordinateurs des utilisateurs. Par exemple, ajoutez une extension de tableau de bord ou de visualisation à une liste d’autorisations sur un ordinateur de test ou une machine virtuelle exécutant une version de Tableau Server qui n’est pas utilisée pour la production.

### Surveiller le trafic créé par l’extension de tableau de bord

Pour évaluer les appels réseau potentiels utilisés par une extension réseau, utilisez des outils de débogage tels que [Fiddler](http://www.telerik.com/fiddler), le [proxy Charles HTTP](http://www.charlesproxy.com/) ou [Wireshark](https://www.wireshark.org/) pour examiner les demandes émises et les réponses apportées par l’extension. Assurez-vous de bien comprendre le contenu demandé par l’extension. Examinez le trafic pour vous assurer que l’extension n’est pas en train de lire des données ou du code qui n’a pas de rapport direct avec l’objectif de l’extension.