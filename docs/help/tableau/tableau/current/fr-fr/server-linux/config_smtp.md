---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1bdb65f793bd69b52622b7eaca3bdabbd3c3057ba1fea8f3cca3d98b0ceaab3
title: Configurer les paramètres SMTP
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51022858a29de42c5ba34f3726092e6f82cac8fae24702215264db81c0ec0536
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres SMTP

Tableau Server peut envoyer un e-mail aux administrateurs de serveur pour les informer de pannes système, et aux utilisateurs du serveur pour des informations sur les vues auxquelles ils sont abonnés et les alertes générées par les données. Vous devez toutefois d’abord configurer le serveur SMTP que Tableau Server utilise pour envoyer un e-mail. Après avoir configuré SMTP, effectuez la procédure de configuration des notifications ([Configurer la notification d’événement serveur](https://help.tableau.com/current/server-linux/fr-fr/email.htm)). Lorsque vous démarrez ou redémarrez le serveur par la suite, une alerte par e-mail se déclenchera, confirmant que vous avez bien configuré les notifications correctement.

Pour pouvoir configurer SMTP, vous devez redémarrer les services Tableau Server.

## SMTP sécurisé

Pour activer et configurer TLS pour SMTP, vous devez utiliser l’interface en ligne de commande TSM comme décrit dans cette rubrique. Tableau Server ne prend en charge que STARTTLS (TLS opportuniste ou explicite).

Si votre entreprise n’utilise pas de certificats publics pour vérifier les connexions TLS, vous pouvez télécharger un certificat privé sur Tableau Server afin de vérifier les connexions de confiance. Pour plus d’informations, voir la commande [tsm security custom-cert add](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#custom-cert-add).

Vous pouvez également configurer SMTP TLS pour le cryptage uniquement en désactivant le processus de validation du certificat. Pour plus d’informations, voir la section _Référence du fichier de configuration_ dans l’onglet _Utiliser l’interface en ligne de commande TSM_ ci-dessous.

1. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850. Pour plus d’informations, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-fr/sign_in_tsm.htm).
2. Cliquez sur Notifications dans l’onglet Configuration et cliquez sur Serveur de messagerie.
3. Entrez les informations de configuration SMTP de votre entreprise :
4. Cliquez sur Enregistrer les modifications en attente après avoir saisi vos informations de configuration.
5. Cliquez sur Modifications en attente en haut de la page :
    
    ![Barre d’outils de Tableau Server Manager indiquant que des modifications sont en attente.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tsm-ui-pending-changes-btn.png)
6. Cliquez sur Appliquer les modifications et redémarrer.
7. Exécutez la commande `tsm email test-smtp-connection` pour afficher et vérifier la configuration de la connexion. Consultez [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/fr-fr/cli_email.htm#tsm).

Pour la configuration initiale de SMTP, nous vous recommandons d’utiliser le modèle de fichier de configuration ci-dessous pour créer un fichier json. Vous pouvez également définir toute clé de configuration unique répertoriée ci-dessous en utilisant la syntaxe décrite dans [tsm configuration set](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration_tsm.htm#TSMSet).

1. Copiez le modèle json suivant dans un fichier.
    
    **Important** : le modèle ci-dessous comprend des options communes à la plupart des déploiements. Après avoir copié le modèle dans un fichier texte, vous devez modifier les valeurs des options pour les exigences de votre serveur SMTP. Vous devrez peut-être supprimer ou ajouter des options. Consultez la section de référence qui suit pour plus d’informations sur les options de clé SMTP prises en charge.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. Exécutez `tsm settings import -f file.json` pour transmettre le fichier json avec les valeurs appropriées à Tableau Services Manager et configurer Tableau Server pour SMTP. Tableau Services Manager validera les entités de valeurs.
3. Exécutez la commande `tsm pending-changes apply` pour appliquer les modifications. Consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-apply).
4. Exécutez la commande `tsm email test-smtp-connection` pour afficher et vérifier la configuration de la connexion. Consultez [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/fr-fr/cli_email.htm#tsm).

### Référence de configuration de l’interface en ligne de commande SMTP

Ce tableau répertorie toutes les options que vous pouvez utiliser pour configurer SMTP à l’aide de l’interface en ligne de commande TSM.

<table style="width: 100%;" class="simple-table"><thead><tr><th>Option</th><th>Description</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>Adresse du serveur SMTP.<p>Exemple&nbsp;:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>Nom d’utilisateur pour le compte SMTP.</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>Numéro de port pour le serveur SMTP. Le paramètre par défaut est 25.</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>Mot de passe du compte serveur SMTP.<p>Exemple&nbsp;:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>Spécifie si la connexion au serveur SMTP est cryptée. La valeur par défaut est «&nbsp;false&nbsp;».</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>Si l’option est activée, Tableau Server refusera de se connecter aux serveurs SMTP sans utiliser TLS. L’option <code>svcmonitor.notification.smtp.ssl_enabled</code> doit également être définie sur «&nbsp;true&nbsp;».</p><p>La valeur par défaut est «&nbsp;false&nbsp;».</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>Si l’option est définie sur «&nbsp;true&nbsp;», Tableau Server vérifie l’identité du serveur SMTP comme spécifié par <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a>. Ces contrôles supplémentaires basés sur le contenu du certificat du serveur sont destinés à prévenir les attaques de type «&nbsp;man-in-the-middle&nbsp;».</p><p>La valeur par défaut est «&nbsp;false&nbsp;».</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>Lors de l’utilisation de TLS, faites confiance aux certificats de tous les serveurs de messagerie, en ignorant la validité de la chaîne de confiance du certificat. Si vous définissez cette clé sur «&nbsp;true&nbsp;», TLS ne sera utilisé que pour crypter le trafic vers l’hôte SMTP.</p><p>La valeur par défaut est «&nbsp;false&nbsp;».</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>Les ensembles de suites de chiffrement par défaut et pris en charge sont définis par la version du JDK qui est installée avec Tableau Server. Voir la section ci-dessous, <a href="#TLS_ciphers" class="xref">Chiffrements TLS</a>, pour une liste des chiffrements pris en charge et des chiffrements par défaut.</p><p>Pour mettre à jour les suites de chiffrement utilisées par Tableau Server pour les connexions SMTP TLS, entrez une liste de suites de chiffrement séparées par des espaces blancs pour cette valeur. Par exemple, <code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>Les versions TLS activées par défaut sur cette version de Tableau Server sont TLSv1, TLSv1.1, TLSv1.2 et TLSv1.3.</p><p>La prise en charge de la version TLS est définie par la version du JDK qui est installée avec Tableau Server.</p><p>Les versions prise en charge de TLS sont <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>.</p><p>Pour mettre à jour les versions utilisées par Tableau Server pour les connexions SMTP TLS, entrez une liste de versions séparées par des espaces blancs pour cette valeur. Par exemple, <code>"TLSv1.2 TLSv1.3"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>Adresse e-mail qui enverra une notification en cas de panne du système. Si l’adresse e-mail entrée doit avoir une syntaxe valide (par exemple ITalerts@bigco.com ou noreply@mycompany), elle ne doit pas nécessairement correspondre à une adresse e-mail existante sur Tableau Server. (Certains serveurs SMTP peuvent toutefois exiger que ce soit un compte de messagerie réel.)<p class="note"><strong>Remarque</strong>&nbsp;: vous pouvez ignorer le paramètre système d’adresse e-mail au niveau de chaque site. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/sites.htm" class="xref">Qu’est-ce qu’un site&nbsp;?</a>.</p><p>Exemple&nbsp;:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>Adresse e-mail qui reçoit les notifications. Si les notifications par e-mail sont activées, vous devez inclure au moins une adresse. Utilisez une virgule pour séparer plusieurs adresses.<p>Exemple&nbsp;:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>URL de Tableau Server. Entrez <code>http://</code> ou <code> https://</code>, suivi du nom ou de l’adresse IP de Tableau Server. Utilisée dans le pied de page de l’email d’abonnement.<p>Exemple&nbsp;:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### Chiffrements TLS

Ce qui suit est une liste de chiffrements TLS qui sont pris en charge par le JDK inclus avec Tableau Server. Dans cette version de Tableau Server, tous ces chiffrements sont activés par défaut. Vous pouvez spécifier une liste personnalisée de chiffrements pour votre configuration SMTP en entrant une liste de valeurs séparées par des espaces blancs avec l’option `svcmonitor.notification.smtp.ssl_ciphers`, comme décrit dans le tableau ci-dessus.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## Autres articles de cette section