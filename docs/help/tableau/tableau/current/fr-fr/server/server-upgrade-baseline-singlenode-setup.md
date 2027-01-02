---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ec5fb540723a306b13ccfd16a29818b2eaacd81b544a099c52466727dcbae25
title: Mise à niveau d’un seul serveur -- Exécution du programme d’installation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 562c7958cf94e235e4aaf41b14f43b8872c6dac9d87899e7b9ccb882513e78bf
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Passer au contenu principal](#main-content)

# Mise à niveau d’un seul serveur -- Exécution du programme d’installation

## Exécuter le programme d’installation

Suivez ces étapes pour mettre à niveau une installation à nœud unique de Tableau Server.

1. Connectez-vous à l’ordinateur avec un compte membre du groupe d’administrateurs locaux.
    
    **Remarque :** si Tableau Server utilise Active Directory/LDAP pour l’authentification, vous devez utiliser un compte de domaine lors de la connexion. L’utilisation d’un compte d’administrateur local entraînera des erreurs lors de l’exécution du script de mise à niveau.
2. Accédez au dossier où vous avez copié le programme d’installation de Tableau Server et exécutez-le.
3. Le programme d’installation vérifie les ressources du système pour confirmer que l’ordinateur est conforme aux exigences et recommandations minimales.
4. Le programme d’installation détermine l’emplacement de votre version existante et installe la nouvelle version côte-à-côte dans le même emplacement. Vous ne pouvez pas modifier l’emplacement.
5. Une fois l’installation terminée, la dernière page du programme d’installation vous indique que la mise à niveau n’est pas encore terminée. Vous devez exécuter un script de mise à niveau, `upgrade-tsm`, pour terminer la mise à niveau. Si Tableau Server est en cours d’exécution, le script vous en informe et vous propose de l’arrêter. Vous devez arrêter Tableau Server pour terminer la mise à niveau.
    
    **Remarque :** si le script de mise à niveau échoue, les détails de l’échec s’affichent dans la fenêtre de commande et vous pouvez réexécuter le script pour essayer d’exécuter à nouveau la mise à niveau. Le script redémarre au point où il a échoué. Cette méthode permet de gagner du temps et constitue une première étape utile si votre mise à niveau échoue. Pour plus d’informations, consultez [Échec de la mise à niveau](https://help.tableau.com/current/server/fr-fr/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    Exécutez le script de mise à niveau de l’une des deux manières suivantes.
    
    - Depuis le programme d’installation :
        
        1. Sélectionnez Lancer automatiquement le script de mise à niveau, et cliquez sur OK :
            
            ![Une boîte de dialogue indiquant que la mise à niveau de Tableau Server est toujours en cours.](/tableau/current/fr-fr/server/fr-fr/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Une fenêtre de commande s’ouvre pour vous permettre d’exécuter le script. Étant donné que vous êtes connecté en tant qu’utilisateur avec des droits d’administrateur local, le script s’exécutera en utilisant vos informations d’identification. Si vous y êtes invité, entrez votre mot de passe.
        
        Cliquez sur OK pour fermer la boîte de dialogue du programme d’installation. Si vous avez désactivé l’option de lancement automatique du script de mise à niveau, vous devrez exécuter le script manuellement, à partir de la ligne de commande.
    - À la ligne de commande :
        
        1. Sur le nœud initial, ouvrez une invite de commande en tant qu’administrateur.
            
            Vous devez ouvrir une nouvelle fenêtre de commande car le programme d’installation met à jour le chemin d’accès à la nouvelle installation.
        2. Accédez au dossier de scripts de votre nouvelle installation.
            
            Par défaut :
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Exécutez le script de mise à niveau :
            
            `upgrade-tsm`
            
            Étant donné que vous êtes connecté en tant qu’utilisateur avec des droits d’administrateur local, le script s’exécutera en utilisant vos informations d’identification. Si vous y êtes invité, entrez votre mot de passe. Vous pouvez spécifier un nom d’utilisateur et un mot de passe différents lorsque vous exécutez le script à l’aide des options `--username` et `--password`.
            
            Pour voir toutes les options disponibles pour le script `upgrade-tsm` , utilisez l’option `-h` :  
            `upgrade-tsm -h`
6. Démarrez Tableau Server. Vous pouvez le faire depuis l’interface utilisateur Web TSM ou depuis une invite de commande :
    
    - Dans TSM, cliquez sur Tableau Server est arrêté, puis Démarrer Tableau Server :
        
        ![Menu déroulant avec l’option Démarrer Tableau Server sélectionnée.](/tableau/current/fr-fr/server/fr-fr/Img/tsm-ui-start-server.png)
    - À l’invite de commande :
        
        1. Ouvrez une nouvelle invite de commande en tant qu’administrateur.
        2. Entrez cette commande :
            
            `tsm start`
            
            Si un message d’erreur vous indique que la commande n’est pas reconnue, fermez toutes les fenêtres de commande, puis ouvrez une invite de commande en tant qu’administrateur.
7. Le processus de mise à niveau laisse vos dossiers existants en place. Vous pouvez les identifier par le code de version. Par exemple :
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

Poursuivez avec la section [Vérifier la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-fr/server-upgrade-baseline-verify-ug.htm).