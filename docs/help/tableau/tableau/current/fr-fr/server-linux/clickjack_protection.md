---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92c4bc7ddc2418bee2b17c821ac72e8e7a0f2a621383d1cd1de544da3991fbc7
title: Protection contre les détournements de clics dans Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/clickjack_protection.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/clickjack_protection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ac703bcedccb031c561f7a108d0768d4b023debfaedc4b8096bbac347ab03af
description: Understand and optionally disable Tableau Server clickjack attack protection.
---
[Passer au contenu principal](#main-content)

# Protection contre les détournements de clics

Tableau Server inclut une protection contre les attaques par détournement de clic. Le _détournement de clic_ est un type d’attaque contre les page Web dans lesquelles l’attaquant tente d’inciter les utilisateurs à cliquer ou à saisir du contenu en affichant la page à attaquer dans une couche transparente sur une page non associée. Dans le contexte deTableau Server, l’objet d’une attaque par détournement de clic pourrait être de capturer les informations d’identification d’un utilisateur ou d’inciter un utilisateur authentifié à modifier des paramètres sur votre serveur. Pour plus d’informations sur les attaques par détournement de clic, consultez [Clickjacking](https://owasp.org/www-community/attacks/Clickjacking) (Détournement de clic) sur le site Web OWASP (Open Web Application Security Project).

**Remarque** : La protection contre les détournements de clics était disponible dans les versions précédentes de Tableau Server, mais elle était désactivée par défaut. Dans les nouvelles installations de Tableau Server 9.1 et ultérieur, la protection contre les détournements de clics sera toujours activée, à moins que vous ne la déasactiviez.

## Effets de la protection contre les détournements de clics

Lorsque la protection contre les détournements de clics est activée dans Tableau Server, le comportement des pages chargées à partir de Tableau Server est modifié comme suit :

- Tableau Server ajoute l’en-tête `X-Frame-Options: SAMEORIGIN` à certaines réponses du serveur. Dans les versions actuelles de la plupart des navigateurs, cet en-tête empêche le chargement de contenu dans un élément **<iframe>**, ce qui évite les attaques de détournement de clics.
- La page de niveau supérieur de Tableau Server ne peut pas être chargée dans les éléments **<iframe>**. Cela inclut la page de connexion. En conséquence, vous ne pouvez pas héberger des pages Tableau Server dans une application que vous créez.
- Seules les vues peuvent être intégrées.
- Si une vue intégrée requiert des informations d’identification de source de données, un message s’affiche dans l’élément **<iframe>** avec un lien permettant d’ouvrir la vue dans une fenêtre sécurisée qui offre à l’utilisateur la possiblité d’entrer en toute sécurité ses informations d’identification. Les utilisateurs doivent toujours vérifier l’adresse de la fenêtre ouverte avant d’entrer les informations d’identification.
- Les vues peuvent être chargées uniquement si elles incluent le paramètre `:embed=y` dans la chaîne de requête, comme dans l’exemple ci-dessous :
    
    `http://<server>/views/Sales/CommissionModel?:embed=y`
    
    **Remarque** : lorsque la protection contre le détournement de clic est activée, il peut arriver que les vues intégrées utilisant l’URL copiée depuis la barre d’adresses du navigateur ne se chargent pas. Ces URL de vue qui contiennent généralement le signe dièse (`#`) après le nom du serveur (par exemple `http://myserver/#/views/Sales/CommissionModel?:embed=y`) sont bloquées lorsque la protection contre le détournement de clic est activée dans Tableau Server.

## Désactivation de la protection contre le détournement de clic

Vous devez laisser la protection contre le détournement de clic activée, à moins qu’elle n’ait un impact sur l’utilisation de Tableau Server. Si vous voulez désactiver la protection contre le détournement de clic, utilisez les commandes `tsm` suivantes :

1. tsm configuration set -k wgserver.clickjack\_defense.enabled -v false
2. tsm pending-changes apply
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-apply).