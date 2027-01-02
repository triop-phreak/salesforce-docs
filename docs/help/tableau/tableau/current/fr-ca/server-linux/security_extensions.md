---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b94fa9d3b799077e1f15b48760762e175506f18b8289e93fd379870ecf2fc357
title: Sécurité des extensions - Meilleures pratiques de déploiement
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/security_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/security_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffdf60cd46ff0f75f90d47e788f050d599ebdb44a2025ab8f29039e7e8ce56e5
description: Best practices for securely deploying dashboard and viz extensions.
---
[Passer au contenu principal](#main-content)

# Sécurité des extensions - Meilleures pratiques de déploiement

Ces meilleures pratiques s’adressent aux responsables et administrateurs informatiques, aux administrateurs de sites et de serveurs Tableau, ainsi qu’à toute personne intéressée par l’utilisation d’extensions de tableau de bord et de visualisation avec Tableau. Les extensions offrent de vastes possibilités d’étendre et de personnaliser l’utilisation de Tableau pour répondre aux besoins analytiques de chaque client. Cette extensibilité doit toujours tenir compte des options appropriées pour la sécurité de leurs données et de leur activité. Les meilleures pratiques s’appliquent aux déploiements combinant des utilisateurs de Tableau Desktop et de Tableau Server ou Tableau Cloud.

## Sécurité pour les extensions dans Tableau

Les extensions sont des applications Web permettant d’étendre les fonctionnalités du tableau de bord ou d’ajouter de nouvelles visualisations à Tableau. Ces solutions peuvent être gérées directement par Tableau ou être déployées entièrement sous forme de services tiers personnalisés. L’hébergement de ces services est possible dans votre propre réseau ou par l’entremise d’un fournisseur externe à votre réseau. Les extensions interagissent avec les autres composants du classeur et procurent une expérience intégrée à l’utilisateur final grâce au contenu analytique de Tableau. Pour procurer cette expérience, les extensions accèdent aux données récapitulatives visibles dans le classeur. Sous certaines configurations, elles peuvent également accéder aux données sous-jacentes du classeur si nécessaire. Ce niveau d’accès et d’interaction est activé par l’API Tableau Extension qui est conçue et prise en charge dans le cadre de la plateforme Tableau.

Tableau prend en charge deux normes pour les extensions :

- [Extensions de confiance Tableau](#Tableau)
- [Extensions réseau](#Network-)

### Extensions de confiance Tableau

Pour favoriser l’utilisation généralisée des extensions dans sa communauté, Tableau gère des services qui facilitent leur déploiement à grande échelle. Ces extensions peuvent être créées et gérées par Tableau directement comme des fonctionnalités de la plateforme, ou par des développeurs partenaires de Salesforce ou Tableau qui collaborent étroitement avec les équipes produit de Tableau pour déployer ensemble des solutions pour un large public via Tableau Exchange. Les extensions de confiance Tableau sont systématiquement hébergées sur l’infrastructure Tableau, et sont gérées et contrôlées par l’équipe produit et développement de Tableau. Tableau teste et révise chaque extension avant son déploiement ou sa mise à jour. Tableau a établi des exigences rigoureuses pour autoriser uniquement la communication entre les clients utilisateurs et les hôtes d’extensions Tableau avec contrôle d’accès. Cette conception permet à Tableau de définir des normes pour les besoins fréquents en matière d’extensions pouvant profiter à sa communauté. Pour satisfaire à cette norme, Tableau met en œuvre différentes solutions :

- [Extensions de bac à sable](#Sandboxe)
- [Extensions développées par Tableau](#Tableau-)
- [Extensions développées par des partenaires de confiance Tableau (facultatif)](#Trusted)

![Un diagramme répertoriant les types d’extensions de confiance Tableau.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tableau_trusted_extensions.png)

#### Extensions de bac à sable

Tableau héberge des extensions de bac à sable qui s’exécutent dans un environnement protégé spécialement configuré pour éliminer le risque d’exfiltration des données.  
L’hôte des extensions de bac à sable Tableau est isolé des autres ressources ou services sur le Web. Une extension de bac à sable peut interroger des données dans le classeur à l’aide de l’API Extensions, mais elle ne peut pas envoyer ces données en dehors du bac à sable. Les résultats de la requête se trouvent sur l’ordinateur client (dans le navigateur) et ne peuvent être envoyés nulle part. L’accès restreint garantit que seuls les employés de Tableau administrent toutes les mises à jour des extensions de bac à sable et sont les seuls à avoir accès à cet hôte d’extensions. Les extensions de bac à sable sont activées par défaut et peuvent être utilisées avec Tableau Public.  

#### Extensions développées par Tableau

Les extensions développées par Tableau sont hébergées par Tableau. Concrètement, ces extensions sont développées et gérées par l’équipe de développement de Tableau comme fonctionnalités de la plateforme. À l’instar des autres fonctionnalités créées par Tableau, les extensions développées par Tableau respectent les normes SDLC de Salesforce. La conception de ces extensions permet de transférer un JavaScript vers l’ordinateur client. Cela permet au client d’effectuer le rendu et le traitement de l’extension. Ces fonctionnalités sont prises en charge directement par l’équipe Tableau et déployées via la même infrastructure hôte de confiance Tableau. Les extensions développées par Tableau sont activées par défaut et peuvent être utilisées avec Tableau Public.

#### Extensions développées par des partenaires de confiance Tableau (facultatif)

Les extensions développées par des partenaires de confiance Tableau sont élaborées par des développeurs tiers partenaires, mais vérifiées et hébergées par Tableau. En prenant en charge le déploiement pour les développeurs partenaires (plusieurs étant d’ailleurs des piliers de longue date de la communauté), ces nouvelles solutions peuvent être déployées conjointement par Tableau et par le partenaire tiers Tableau Exchange. Tableau teste chaque solution tierce (et chaque mise à jour) avant de la déployer pour une utilisation en production. Le processus inclut des tests fonctionnels et de communication réseau, ainsi que des analyses automatisées du code pour détecter les vulnérabilités à corriger. Comme les autres extensions de confiance Tableau, ces extensions limitent la communication exclusivement entre le client utilisateur et l’hôte Tableau. Seuls les employés de Tableau bénéficient d’un accès direct contrôlé à l’hôte. Même si Tableau ne peut pas directement effectuer des modifications ou appliquer des correctifs à ces solutions tierces, la continuité et la disponibilité du service sont régies par Tableau. Les extensions développées par des partenaires de confiance Tableau doivent être activées par les administrateurs en vue de leur utilisation, mais elles sont généralement recommandées et sont activées pour Tableau Public.

### Extensions réseau

Les extensions réseau sont des extensions qui ne sont pas gérées par Tableau. Elles peuvent être hébergées sur des serveurs Web qui sont situés à l’intérieur ou à l’extérieur de votre réseau local et qui ont un accès complet au Web. Cela permet aux extensions réseau de satisfaire des besoins d’intégration plus ciblés ou des objectifs de déploiement personnalisés en dehors des normes de Tableau. Les extensions réseau peuvent se connecter avec d’autres applications et services pour ajouter de nouvelles fonctionnalités intégrées à Tableau, comme la génération de langage naturel externe à Tableau ou la prise en charge de scénarios d’écriture différée. Les extensions réseau bénéficient d’un accès complet au Web, leur permettant d’offrir de riches fonctionnalités et expériences du fait de leur connexion à des ressources externes. Cependant, comme elles sont susceptibles de communiquer avec d’autres services et ne sont pas gérées par Tableau, nous vous conseillons de les évaluer avant leur déploiement ou leur adoption à grande échelle.

#### Extensions réseau déployées localement

Les extensions peuvent offrir une souplesse de déploiement, par exemple en permettant leur exécution localement dans un réseau local. Cette option est particulièrement utile pour les déploiements nécessitant un réseau isolé ou pour les organisations qui préfèrent gérer leurs propres extensions. Par exemple, les développeurs internes peuvent créer des extensions personnalisées qui satisfont à des besoins de déploiement précis. Les extensions réseau favorisent l’objectif de déploiement autonome. Ces extensions locales étant exécutées sur des hôtes non-Tableau et soumises à leurs propres définitions de version personnalisées, nous vous conseillons de collaborer avec vos développeurs pour planifier convenablement la gestion de cette ressource d’extension interne et du processus pertinent pour les utilisateurs de votre déploiement. De par sa conception, l’architecture de l’extension réseau autorise un accès intégral à Internet. Il revient donc aux clients d’élaborer leur propre processus d’examen pour s’assurer que les extensions ne communiquent qu’avec les ressources Web autorisées et disposent de mesures de cybersécurité adéquates pour se protéger contre les risques. Les extensions réseau locales doivent être ajoutées à la liste d’autorisations des extensions de déploiement par les administrateurs Tableau avant d’être autorisées à l’utilisation. Ces solutions locales ne sont pas utilisées dans Tableau Public.

#### Extensions réseau gérées par un fournisseur tiers

L’architecture de l’extension réseau permet également que les extensions soient fournies par un fournisseur tiers de confiance, y compris directement par un partenaire Tableau avec lequel vous avez établi une relation formelle de fournisseur. Dans ces cas, une extension réseau non gérée par Tableau permet aux fournisseurs de proposer une prise en charge directe en production ou des services personnalisés. Lorsqu’elle est gérée en toute confiance, cette opération peut simplifier et enrichir la personnalisation pour Tableau offerte par un fournisseur de renom. Nous recommandons aux clients de collaborer directement avec les fournisseurs tiers pour mieux comprendre comment leurs méthodes de développement, leur conception du code des extensions et leur sécurité s’alignent sur leurs directives internes. Ces extensions réseau doivent être ajoutées à la liste d’autorisations des extensions de déploiement par les administrateurs Tableau avant d’être autorisées à l’utilisation. Dans de rares cas, ces solutions sont autorisées dans Tableau Public en tant qu’exceptions particulières pour des objectifs communautaires.

### Considérations sur les risques liés aux extensions réseau

Les extensions étant des applications Web, il est possible qu’une extension réseau soit vulnérable à certains types d’attaques malveillantes, ce qui pourrait présenter un risque pour votre ordinateur ou vos données. Le projet [Open Web Application Security Project](https://www.owasp.org/) (OWASP) identifie chaque année les risques les plus critiques pour la sécurité des applications Web. Voici quelques-uns de ces risques :

- Injection SQL
- Scripts intersites (XSS)
- Exposition de données sensibles

Ces risques pourraient compromettre l’extension si les développeurs de l’extension ne valident pas et ne traitent pas correctement les entrées utilisateur, ou s’ils génèrent des requêtes dynamiques pour accéder aux bases de données sensibles. Lorsque vous évaluez les extensions que vous voulez autoriser dans Tableau, assurez-vous de prendre en compte comment elles gèrent l’authentification, l’accès aux données ou les entrées utilisateur, et comment elles atténuent les risques de sécurité.

### Atténuer les risques de sécurité posés par les extensions réseau

La première étape consiste à comprendre le fonctionnement d’une extension afin d’identifier les risques pour votre entreprise. Souvent, l’extension d’un tableau de bord ou d’une visualisation n’accède pas aux données sous-jacentes du classeur et l’ensemble du code JavaScript s’exécute dans le contexte du navigateur exécuté sur l’ordinateur de l’utilisateur. Dans ces cas, aucune donnée ne quitte l’ordinateur même si l’extension est éventuellement hébergée sur un site tiers extérieur à votre domaine. Certaines extensions vous permettent de connecter Tableau à d’autres applications que vous avez déjà déployées dans votre domaine.

Tableau fournit des mesures de sécurité et des exigences de sécurité pour les extensions. Ces exigences sont activées pour Tableau Desktop, Tableau Server et Tableau Cloud.

- Toutes les extensions doivent utiliser le protocole HTTP Secure (HTTPS).
- Par défaut, toute personne utilisant un tableau de bord avec une extension réseau sera invitée à autoriser l’exécution de l’extension. L’extension doit demander l’autorisation si elle doit accéder aux données sous-jacentes.
- Pour fonctionner sur Tableau Server ou Tableau Cloud, l’URL de l’extension réseau doit être ajoutée à une liste autorisée. L’administrateur de serveur gère cette liste pour Tableau Server; l’administrateur de site gère cette liste pour Tableau Cloud.
- Sur Tableau Server et Tableau Cloud, l’administrateur de serveur ou de site (respectivement) peut contrôler si l’invite apparaît pour chaque extension réseau.

Pour plus d’informations, consultez [Gérer les extensions de tableau de bord et de visualisation dans Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/dashboard_extensions_server.htm).

## Gérer les extensions à l’aide de Tableau

Les extensions permettent d’ajouter des fonctionnalités uniques aux tableaux de bord et de nouvelles visualisation aux classeurs. Vous pouvez utiliser des extensions pour intégrer directement le tableau de bord avec des applications extérieures à Tableau. Les extensions ouvrent tout un monde de possibilités, mais il peut arriver que vous ayez besoin ou envie de garder le contrôle sur le déploiement des extensions dans votre entreprise. A cet égard, les extensions ne sont pas différentes de tout autre logiciel que vous avez l’intention d’utiliser. Avant de déployer des applications logicielles dans votre entreprise, vous devez tester et vérifier minutieusement que le logiciel fonctionne comme prévu et qu’il est sécurisé. Il en va de même pour les extensions.

Déterminez d’abord le niveau d’accès que vos utilisateurs devraient avoir et identifiez les extensions que vous souhaitez utiliser (ou à l’inverse, les extensions que vous ne souhaitez pas utiliser). Puis, utilisez les contrôles et les fonctionnalités de Tableau pour restreindre et organiser les extensions de tableau de bord et de visualisation auxquels les utilisateurs ont accès.

- Avez-vous besoin de restreindre qui peut ajouter ou utiliser des extensions dans Tableau Desktop? Consultez [Recommandations pour Tableau Desktop](#Recommen)
- Avez-vous besoin de restreindre ou de contrôler les extensions auxquelles vos utilisateurs ont accès? Consultez [Recommandations pour Tableau Server et Tableau Cloud](#Recommen2).

## Recommandations pour Tableau Desktop

Vous disposez d’une gamme d’options pour déployer Tableau Desktop dans votre entreprise. Vous pouvez autoriser l’accès sans restriction aux extensions, ou vous pouvez imposer des limites et des restrictions sur qui peut accéder aux extensions et dans quelles circonstances.

Par défaut, les utilisateurs de Tableau Desktop ont un accès illimité aux extensions réseau et de confiance Tableau. Tableau fournit cinq options qui peuvent être utilisées dans n’importe quelle permutation lors de l’installation pour modifier les paramètres par défaut.

- Désactiver toutes les extensions (`DISABLEEXTENSIONS`)
- Désactiver les extensions réseau (`DISABLENETWORKEXTENSIONS`).
- Désactiver les extensions de bac à sable (`DISABLESANDBOXEXTENSIONS`).
- Désactiver les extensions réseau (`DISABLETABTRUSTEDEXTENSIONS`).
- Désactiver les extensions développées par des partenaires de confiance Tableau (`DISABLE3PTRUSTEDEXTENSIONS`).

**Remarque :** Vous pouvez modifier ces paramètres après l’installation de Tableau Desktop en modifiant le Registre (Windows) ou en exécutant un script (Mac) sur chaque ordinateur de bureau. Consultez [Désactiver les extensions de tableau de bord](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_setting_changes.htm#dashboard_extensions).

### Exemples de scénarios de déploiement

En utilisant les paramètres d’installation, vous pouvez déployer Tableau Desktop de plusieurs façons.

- **Autoriser toutes les extensions :** dans ce scénario de déploiement, vous choisissez de faire confiance aux auteurs Tableau pour sélectionner les extensions réseau et de confiance Tableau qu’ils souhaitent utiliser. Si vous voulez donner aux utilisateurs de Tableau Desktop davantage de flexibilité, utilisez les paramètres d’installation par défaut. Avec les paramètres par défaut, les utilisateurs de Tableau Desktop ont un accès illimité aux extensions réseau et de confiance Tableau. Les paramètres par défaut sont : `DISABLEEXTENSIONS=0` et `DISABLENETWORKEXTENSIONS=0`. Consultez [Installer Tableau Desktop depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm).
    
    **N’autoriser que les extensions de confiance Tableau** : dans ce scénario, vous déléguez aux services d’extension Tableau la responsabilité d’examiner, de déployer et de gérer convenablement les extensions utiles à l’ensemble de la communauté, mais vous avez des réserves concernant les extensions réseau et voulez en empêcher l’utilisation pour le moment. Pour désactiver la prise en charge les extensions réseau, définissez la propriété `DISABLENETWORKEXTENSIONS` (`DISABLENETWORKEXTENSIONS=1`). Conservez le paramètre par défaut pour l’activation des extensions (`DISABLEEXTENSIONS=0`). Consultez [Installer Tableau Desktop depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm).
- **N’autoriser que les extensions de bac à sable** : dans ce scénario, vous avez peut-être déjà utilisé des extensions de bac à sable et vous estimez qu’elles peuvent être utilisées en toute sécurité.  
    Vous n’êtes toutefois pas disposé à actualiser votre stratégie pour étendre l’utilisation des extensions développées par Tableau et par ses partenaires de confiance, ni ne souhaitez modifier la stratégie pour autoriser les extensions réseau. Vous souhaitez seulement autoriser l’utilisation des extensions de bac à sable comme cela s’est fait jusqu’à présent, et vous entendez bloquer l’utilisation de toutes les autres formes d’extensions réseau et de confiance Tableau. Pour désactiver la prise en charge des extensions réseau, des extensions développées par Tableau et par ses partenaires de confiance : définissez la propriété `DISABLENETWORKEXTENSIONS` (`DISABLENETWORKEXTENSIONS=1`), la propriété `DISABLETABTRUSTEDEXTENSIONS` (`DISABLETABTRUSTEDEXTENSIONS=1`) et la propriété `DISABLE3PTRUSTEDEXTENSIONS` (`DISABLE3PTRUSTEDEXTENSIONS=1`). Conservez le paramètre par défaut pour l’activation des extensions (`DISABLEEXTENSIONS=0`). Consultez [Installer Tableau Desktop depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm).
- **Aucune extension autorisée :** dans ce scénario, vous ne voulez pas autoriser les utilisateurs à utiliser des extensions de l’un ou l’autre type. Dans ce cas, désactivez la prise en charge de toutes les extensions à l’aide de la propriété `DISABLEEXTENSIONS` (`DISABLEEXTENSIONS=1`). Consultez [Installer Tableau Desktop depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm) .

**Utiliser une combinaison de paramètres** Vous pouvez avoir certains utilisateurs qui requièrent et devraient avoir un accès illimité à toutes les extensions, et d’autres pour lesquels l’accès aux extensions en mode Sandbox est suffisant, et enfin un ensemble d’utilisateurs qui n’ont pas besoin du tout d’accès aux extensions. Comme les options d’extension sont définies par ordinateur de bureau, vous pouvez configurer votre déploiement pour des utilisateurs spécifiques et leurs cas d’utilisation.

**Création Web :** si Tableau Server ou Tableau Cloud est disponible pour vos utilisateurs, ils peuvent utiliser la création Web pour accéder aux extensions. Dans la création Web, les paramètres du serveur ou du site pour les extensions s’appliquent. Dans ce cas, les administrateurs de serveur et de site déterminent les extensions auxquelles les utilisateurs peuvent accéder. Cette gestion est basée sur les paramètres des extensions de serveur et de site, qui incluent les options d’extension de confiance Tableau et la liste d’autorisations des extensions pour les extensions réseau explicites.  

![Un diagramme illustrant la distinction entre l’accès illimité et l’accès restreint aux extensions Tableau.](/tableau/current/fr-ca/server-linux/fr-ca/Img/ext_desktop_deploy3.png)

## Recommandations pour Tableau Server et Tableau Cloud

Si vos utilisateurs ont accès à Tableau Server ou Tableau Cloud, vous pouvez utiliser les contrôles de sécurité intégrés pour limiter et restreindre les extensions pouvant être utilisées et dans quelles circonstances. Si vous avez désactivé les extensions sur Tableau Desktop, vous pouvez toujours autoriser les utilisateurs à ajouter des extensions dans la création Web, mais vous pouvez limiter le nombre d’extensions autorisées à s’exécuter à celles que vous approuvez.

![Un diagramme illustre comment les paramètres de Tableau Server et de Tableau Cloud gèrent l’accès aux extensions.](/tableau/current/fr-ca/server-linux/fr-ca/Img/ext_server_deploy3.png)

### Autoriser les extensions de confiance Tableau et les extensions réseau de la liste d’autorisations

Depuis Tableau 2025.3, Tableau permet à certaines extensions de confiance Tableau de s’exécuter par défaut. Ainsi, les extensions de bac à sable et les extensions développées par Tableau sont accessibles directement, alors que les extensions développées par des partenaires de confiance Tableau peuvent être activées par les administrateurs. Même si nous recommandons toutes les extensions de confiance Tableau, comme dans notre environnement Tableau Public, par exemple, nous pensons qu’il est essentiel que les administrateurs définissent la stratégie adaptée à leurs déploiements.

Les extensions réseau ne sont pas autorisées sauf si elles ont été ajoutées à la liste d’autorisations. Les administrateurs peuvent modifier les paramètres et ajouter des extensions réseau à la liste d’autorisations du site (Paramètres \> Extensions \> Activer des extensions spécifiques).

**Remarque :** Pour que la liste d’autorisations soit utilisée par défaut dans les extensions de Tableau 2018.2 et Tableau 2018.3, vous devez modifier les paramètres du site. Dans la page des paramètres des extensions, sous Comportement par défaut des extensions, désactivez l’option Activer les extensions inconnues.... Dans Tableau Server 2019.1, Tableau 2019.2 et Tableau 2019.3, par défaut, aucune extension ne peut être exécutée si elle n’a pas été ajoutée à la liste d’autorisations.

#### Liste de contrôle pour la liste autorisée :

- L’extension provient-elle d’une source que vous connaissez et en laquelle vous avez confiance?
- Vérifiez l’URL de l’extension. L’URL semble-t-elle suspecte ou contient-elle des noms de domaine douteux?
- L’extension nécessite-t-elle l’accès à des données complètes (données sous-jacentes) ou résumées? Consultez [Comprendre l’accès aux données](https://help.tableau.com/current/server-linux/fr-ca/dashboard_extensions_server.htm#Understa).
- Testez les extensions avant d’autoriser leur utilisation à grande échelle. Consultez Tester la sécurité des extensions. Voir [Tester la sécurité des extensions réseau](https://help.tableau.com/current/server-linux/fr-ca/dashboard_extensions_server.htm#Test).

#### Ajouter des extensions à la liste autorisée :

- Consultez [Ajouter des extensions à la liste d’autorisations et configurer l’extension](https://help.tableau.com/current/server-linux/fr-ca/dashboard_extensions_server.htm#Add).

### Bloquer l’exécution d’extensions spécifiques sur Tableau Server

Sur Tableau Server, vous pouvez bloquer des extensions spécifiques en ajoutant leur URL à la liste bloquée. Cette option est utile si vous avez plusieurs sites qui sont configurés différemment pour les extensions. Par exemple, si vous avez un site de test où vous voulez pouvoir tester des extensions internes ou tierces, vous avez peut-être activé le comportement par défaut pour les extensions, où les extensions ne figurant pas sur la liste sont autorisées à fonctionner à condition qu’elles n’accèdent pas aux données sous-jacentes dans le classeur. L’ajout d’une extension à la liste de termes bloqués permet d’éviter qu’elle ne soit utilisée par inadvertance sur le site de test.

- Ajoutez l’URL des extensions que vous ne voulez pas autoriser à la liste de termes bloqués. Cette option est uniquement disponible pour Tableau Server. Consultez [Bloquer des extensions spécifiques](https://help.tableau.com/current/server-linux/fr-ca/dashboard_extensions_server.htm#Block).

### Désactiver des extensions pour un site

Par défaut, les extensions sont activées sur Tableau Server et Tableau Cloud. Sur Tableau Server, l’administrateur de serveur peut désactiver les extensions pour un site. Sur Tableau Cloud, l’administrateur de site peut désactiver les extensions pour le site. Sur Tableau Server, l’administrateur de serveur peut désactiver complètement les extensions, ce qui a pour effet de remplacer les paramètres du site. Vous ne devriez pas avoir à modifier ce paramètre sur le serveur ou pour le site, car vous pouvez contrôler les extensions réseau que vous souhaitez autoriser à l’aide de la liste d’autorisations. Vous pouvez également contrôler les paramètres des extensions de confiance Tableau, où les extensions de bac à sable et les extensions développées par Tableau sont autorisées par défaut.

- Pour désactiver les extensions sur un site (Tableau Server, Tableau Cloud), modifiez les paramètres du site qui permettent aux utilisateurs d’exécuter des extensions sur le site. Consultez [Contrôler l’utilisation des extensions](https://help.tableau.com/current/server-linux/fr-ca/dashboard_extensions_server.htm#Control).

### Afficher ou masquer les invites utilisateur à exécuter les extensions réseau

Lorsque vous ajoutez une extension réseau à la liste autorisée, vous pouvez configurer si les utilisateurs voient les invites par défaut lorsqu’ils ajoutent une extension à un tableau de bord, ou lorsqu’ils interagissent avec une vue comportant une extension. L’invite fournit à l’utilisateur des détails sur l’extension réseau et indique si l’extension a accès aux données complètes. L’invite donne aux utilisateurs la possibilité d’autoriser ou d’interdire l’exécution de l’extension. Vous pouvez masquer cette invite aux yeux des utilisateurs, dans quel cas l’extension s’exécute immédiatement. Lorsqu’elles sont activées pour un site, les extensions en mode Sandbox sont autorisées par défaut et n’affichent pas d’invites utilisateur.

### Désactiver totalement ou partiellement des extensions de confiance Tableau

Depuis Tableau 2025.3, Tableau permet à certaines extensions de confiance Tableau de s’exécuter par défaut sur Tableau Server et Tableau Cloud. Les extensions de bac à sable et les extensions développées par Tableau sont accessibles directement, alors que les extensions développées par des partenaires de confiance Tableau peuvent être activées par les administrateurs. Les extensions de bac à sable fonctionnent dans un environnement protégé et sont hébergées par Tableau. Les extensions développées par Tableau sont créées, gérées et hébergées par Tableau. Les extensions développées par des partenaires de confiance Tableau sont créées et gérées par des développeurs partenaires tiers, mais leurs solutions et mises à jour sont examinées et hébergées par Tableau pour assurer leur disponibilité et leur évolutivité.

Les administrateurs peuvent déterminer si les utilisateurs peuvent exécuter toutes, certaines ou aucune des extensions de confiance Tableau sur un site. Les extensions de confiance n’ont pas besoin d’être ajoutées à la liste d’autorisations. Lorsque les extensions de confiance Tableau sont autorisées, les utilisateurs peuvent librement les ajouter aux classeurs et peuvent ouvrir et utiliser des classeurs contenant des extensions de confiance Tableau. Si vous devez bloquer une extension de confiance Tableau, veuillez contacter Tableau pour obtenir l’URL de l’extension concernée et l’ajouter à la liste de termes bloqués du serveur.  
Les administrateurs de serveur peuvent ajouter n’importe quelle extension à la liste générale de termes bloqués de leur déploiement. Si vous devez désactiver complètement les extensions de confiance Tableau, vous pouvez modifier les paramètres par défaut du site. Si vous modifiez le paramètre par défaut des extensions de confiance Tableau, seules les extensions qui figurent sur la liste d’autorisations seront autorisées à s’exécuter.