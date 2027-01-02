---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1906c3414d3a5aea43363d6777716ac7ec30a694c391af17a1402823fadf80e
title: Jetons d’accès personnel pour Tableau Cloud Manager
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bfeeb3392e5addd03f0213e4f40bfa83a50358c485efaad17b436254c00421f
description: Create and revoke personal access tokens to authenticate to the Tableau Cloud Manager REST API.
---
[Passer au contenu principal](#main-content)

# Jetons d’accès personnel pour Tableau Cloud Manager

Les jetons d’accès personnels (Personal access tokens, PAT) permettent de créer des jetons d’authentification de longue durée. Les PAT vous permettent de vous connecter à l’API REST de Tableau Cloud Manager (TCM) sans nécessiter d’informations d’identification codées en dur (nom d'utilisateur et mot de passe) ni de connexion interactive. Pour plus d'informations, consultez [API REST de Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/fr-ca/index.html).

> [!WARNING]
> 
> **Important :** Les PAT pour TCM ne peuvent pas être utilisés pour se connecter à l’API REST de Tableau. Pour vous authentifier auprès de l’API REST de Tableau, vous devez utiliser les PAT générés dans Tableau Cloud. Pour plus d’informations sur l’utilisation des PAT dans Tableau Cloud, consultez [Jetons d’accès personnels](https://help.tableau.com/current/online/fr-ca/security_personal_access_tokens.htm).

Nous vous recommandons de créer des PAT pour les tâches et scripts automatisés créés avec l’API REST de Tableau Cloud Manager :

- **Amélioration de la sécurité :** Les PAT réduisent les risques dans le cas où les identifiants sont compromis. Au lieu d’utiliser un nom d’utilisateur et un mot de passe, les utilisateurs peuvent réduire le risque de compromission des identifiants en utilisant un jeton d’accès personnel pour les tâches automatisées. Si un PAT est compromis ou s’il est utilisé dans une automatisation défaillante ou présentant un risque, vos utilisateurs et vous même pouvez simplement révoquer le PAT au lieu de faire tourner ou de révoquer les identifiants de l’utilisateur.
- **Gestion de l’automatisation :** Un PAT peut être créé pour chaque script ou tâche exécutée. Cela vous permet de cloisonner et de passer en revue les tâches d’automatisation au sein de votre entreprise. De plus, en utilisant des PAT, la réinitialisation des mots de passe ou les modifications de métadonnées (nom d’utilisateur, courriel, etc.) sur les comptes utilisateur ne perturbent pas l’automatisation comme ce serait le cas lorsque les identifiants sont codés en dur dans les scripts.

Remarques :

- Les PAT sont requis pour effectuer une demande de connexion à l'API REST de Tableau Cloud Manager à Tableau Cloud Manager (TCM) lorsque l'authentification multifacteur (MFA) est activée avec l'authentification Tableau.
- Les PAT ne sont pas utilisés pour l’accès générique des clients à TCM.
- Les jetons d’accès personnels sont automatiquement révoqués lorsque la méthode d’authentification TCM est changée.
- La première fois que vous vous connectez à l’API REST de Tableau Cloud Manager, un jeton d’accès personnel doit être créé à l’aide de l’interface utilisateur de TCM en suivant la procédure décrite ci-dessous ou dans la section [Authentification](https://help.tableau.com/current/api/cloud-manager/fr-ca/docs/authentication.html) de l’aide de l’API REST de TCM.

## Comprendre les jetons d’accès personnels

Lorsqu’un jeton d’accès personnel (PAT) est créé, il est haché puis stocké dans le référentiel. Une fois le PAT haché et stocké, le secret du PAT apparaît une seule fois à l’utilisateur, et ne sera plus accessible une fois que l’utilisateur aura fermé la boîte de dialogue. Par conséquent, les utilisateurs sont invités à copier le PAT dans un endroit sûr et à le traiter comme un mot de passe.

Lorsque le PAT est utilisé au moment de l’exécution, Tableau Cloud Manager (TCM) compare le PAT présenté par l’utilisateur à la valeur de hachage stockée dans le référentiel. Si une correspondance est établie, une session authentifiée est lancée. Dans le cadre de l’autorisation, la session TCM authentifiée par un PAT a le même accès et les mêmes privilèges que le propriétaire du PAT.

### À propos de l’expiration des PAT

Les jetons d'accès personnels (PAT) expirent s'ils ne sont pas utilisés après 15 jours consécutifs ou en fonction de la valeur d'expiration du jeton sélectionnée lors de la création du PAT, selon la première éventualité.

Une fois que les PAT ont expiré, ils ne peuvent plus être utilisés pour l’authentification et sont supprimés de la page Paramètres de mon compte de l’administrateur nuagique.

## Tâches de gestion des jetons d’accès personnels des administrateurs nuagiques

### Créer un PAT

Cette procédure vous oblige à copier un secret dans un fichier. Le secret est la chaîne de caractères que vous allez inclure dans vos scripts d’automatisation et qui sera utilisée pour vous authentifier à Tableau Cloud Manager (TCM). Traitez le secret comme un mot de passe : protégez-le et ne le partagez avec personne.

Pour créer un PAT, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur nuagique.
2. En haut d’une page, cliquez sur votre image de profil ou vos initiales, puis sélectionnez Paramètres de mon compte.
3. Sous Jetons d'accès personnels, cliquez sur Créer un jeton.
4. Entrez un nom descriptif pour votre jeton dans le champ Nom du jeton.
5. Sélectionnez la date d'expiration du jeton et cliquez sur Créer un jeton.
6. Dans la boîte de dialogue Jeton d’accès personnel, cliquez sur Copier le secret.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/pats_secret.png)
7. Collez le secret dans un fichier et stockez le fichier dans un endroit sûr.
8. Lorsque vous avez terminé, cliquez sur Terminé.

**Remarque :** Un utilisateur peut avoir jusqu’à 104 PAT.

### Révoquer un PAT

Les administrateurs nuagiques peuvent révoquer leur PAT sur la page des paramètres de leur compte en procédant comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur nuagique.
2. En haut d’une page, cliquez sur votre image de profil ou vos initiales, puis sélectionnez Paramètres de mon compte.
3. Dans la section Jetons d’accès personnels, identifiez le PAT que vous souhaitez révoquer, puis cliquez sur Révoquer le jeton.
4. Dans la boîte de dialogue Supprimer, cliquez sur Supprimer.