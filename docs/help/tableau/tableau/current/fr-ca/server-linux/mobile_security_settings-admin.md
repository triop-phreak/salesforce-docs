---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06725adc2c5580388f3d44cf286082461b323bf0ce04fe3cc9898b82c7052aa1
title: Paramètres de sécurité de l’application Tableau Mobile
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b44bf03aec42fa9036633716da426ded6990474349c81cbed00dff682baf66ac
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Paramètres de sécurité de l’application Tableau Mobile

Ajustez les stratégies de sécurité Tableau Server pour l’application Tableau Mobile. Ces stratégies permettent de sécuriser vos données en vérifiant si les appareils mobiles sont compromis et en limitant certaines interactions avec l’application Tableau Mobile.

Les stratégies s’appliquent uniquement à la version standard de Tableau Mobile, et non aux versions MAM de l’application. Si vous avez déployé une application MAM, utilisez les spécifiques à Tableau Mobile, en plus des paramètres de votre système MAM, pour sécuriser l’application.

## Paramètres de sécurité

Configurez les paramètres de sécurité pour Tableau Mobile sur la page des paramètres du site pour Tableau Server ou à l’aide de l’API REST. Pour en savoir plus sur L’API REST, consultez [Référence des paramètres du site Mobile](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_mobile_settings.htm) dans l’aide de l’API REST Tableau.

Pour accéder à la page des paramètres du site :

1. Connectez-vous à votre site Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation, sélectionnez Paramètres.
3. Sélectionnez l’onglet Mobile.

Depuis , il est possible d’accéder aux paramètres de sécurité des appareils mobiles de Server 2023.1.

Ces paramètres incluent la détection des conditions suivantes :

- Détection du débridage
    
    Ce paramètre est activé par défaut au niveau Critique et permet de détecter si l’application s’exécute sur un appareil débridé.
- Détection de logiciels malveillants (appareils Android uniquement)
    
    Ce paramètre est activé par défaut au niveau Critique et permet de détecter si l’appareil contient des logiciels malveillants.
    
    > [!IMPORTANT]
    > 
    > Depuis septembre 2025, Tableau Mobile ne prend plus en charge le paramètre de détection des logiciels malveillants. Le paramètre de détection des logiciels malveillants a été retiré de la page des paramètres de Tableau Cloud en septembre 2025 et de la page des paramètres de Tableau Server dans Tableau Server version 2025.2.3. Toute configuration du paramètre de détection des logiciels malveillants dans les versions antérieures de Tableau Server n’aura aucun effet sur l’application Tableau Mobile.
- Nombre maximum de jours hors ligne sans actualisation des stratégies
    
    Ce paramètre est activé par défaut au niveau Critique avec un maximum de 14 jours par défaut. Il détermine si l’application peut être utilisée sur un appareil qui est resté hors ligne (et donc sans actualisation de stratégies) plus longtemps que la durée maximale configurée.
- Empêcher le débogage
    
    Ce paramètre est activé par défaut et ne peut pas être désactivé. Il détecte si l’appareil est associé à un débogueur.
- Partage d’écran et captures d’écran (appareils Android uniquement)
    
    Ce paramètre est activé par défaut et permet de déterminer si un utilisateur de l’application Tableau Mobile peut partager des captures d’écran ou utiliser le partage d’écran avec l’application.

Vous pouvez modifier le niveau de gravité du paramètre de détection du débridage :

- **Avertissement** : appliquez la stratégie et, en cas d’échec, affichez un message de blocage pouvant être ignoré.
- **Erreur** : appliquez la stratégie et, en cas d’échec, affichez un message de blocage jusqu’à ce que le problème soit résolu.
- **Critique** : appliquez la stratégie et, en cas d’échec, affichez un message de blocage. L’application décide alors de la manière de se déconnecter de la session ou de la désactiver par l’intermédiaire des fournisseurs. Il s’agit de la valeur par défaut.