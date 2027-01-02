---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fe883f1d25a4022fcc6443163baccdbfbcdc3c5234d24b9dc0d64ae9dd70928
title: Kerberos 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 109ae99b1d51d29688ffb020807906e93d6194a16b14ce1d4e50244b1d0c3cb7
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Kerberos 구성

Tableau Server에서 Kerberos를 사용하도록 구성할 수 있습니다. 이렇게 하면 조직에 있는 모든 응용 프로그램에 SSO(Single Sign-On) 환경을 제공할 수 있습니다. Kerberos를 사용하도록 Tableau Server를 구성하려면 먼저 환경이 [Kerberos 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/kerberos_requ.htm)을 충족하는지 확인해야 합니다.

**참고:** Tableau Server에 대한 싱글 사인온용 Kerberos 제한 위임은 지원되지 않습니다. 데이터 소스용 제한 위임은 지원됩니다. 자세한 내용은 [Kerberos 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/kerberos_requ.htm)에서 SSO(Single-Sign On)를 참조하십시오.

Kerberos를 구성하려면 먼저 Kerberos를 사용하도록 설정한 다음 사용자 인증을 위한 Keytab 파일을 지정해야 합니다. 지정한 Keytab 파일에는 사용자 인증을 위한 Tableau Server의 서비스 공급자 이름이 구성되어 있어야 합니다. 데이터 원본에 Kerberos 인증을 사용하는 경우 해당 자격 증명은 Tableau Server에서 Kerberos를 구성하는 동안 지정하는 단일 Keytab 파일에 포함되어야 합니다.

재해 복구 계획의 일부로, Tableau Server에서 떨어진 안전한 위치에 keytab 파일의 백업을 보관하는 것이 좋습니다. Tableau Server에 추가하는 keytab 파일은 클라이언트 파일 서비스에 의해 저장되고 다른 노드에 배포됩니다. 그러나 파일은 복구 가능한 형식으로 저장되지 않습니다. 자세한 내용은 [Tableau Server 클라이언트 파일 서비스](https://help.tableau.com/current/server-linux/ko-kr/server_process_cfs.htm)를 참조하십시오.

1. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-computer-name>:8850. 자세한 내용은 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)을 참조하십시오.
2. 구성 탭에서 ID 및 액세스를 클릭한 다음 인증 방법을 클릭합니다.
3. 인증 방법의 드롭다운 메뉴에서 Kerberos를 선택합니다.
4. Kerberos에서 SSO(Single Sign-On)에 Kerberos 사용을 선택합니다.
5. keytab 파일을 서버에 복사하려면 파일 선택을 클릭한 다음 컴퓨터의 파일을 찾아 선택합니다.
    
    ![Kerberos 구성 스크린샷](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-kerberos.png)
6. 구성 정보를 입력한 후 보류 중인 변경 내용 저장을 클릭합니다.
7. 페이지 맨 위에서 보류 중인 변경 내용을 클릭합니다.
    
    ![보류 중인 변경 내용이 있음을 나타내는 Tableau Server Manager 툴바입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-pending-changes-btn.png)
8. 변경 내용 적용 후 다시 시작을 클릭합니다.

1. Tableau Server를 실행하는 컴퓨터에 Keytab 파일을 복사하고 다음 명령을 실행하여 파일에 사용 권한을 설정하십시오.
    
    `chmod 644 "/path/keytab_file"`
    
    분산 클러스터 배포 환경에서 Tableau Server를 실행하는 경우 각 노드에 Keytab 파일을 수동으로 배포한 다음 사용 권한을 설정해야 합니다. Keytab 파일을 클러스터의 각 노드에서 동일한 디렉터리에 복사하십시오. 각 노드에 Keytab 파일을 복사하고 파일에 사용 권한을 설정한 후 한 노드에서 다음 TSM 명령을 실행합니다. 구성이 각 노드로 전파됩니다.
2. 다음 명령을 입력하여 Keytab 파일의 위치와 이름을 지정합니다.
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. 다음 명령을 입력하여 Kerberos를 사용하도록 설정합니다.
    
    `tsm authentication kerberos enable`
4. `tsm pending-changes apply`를 실행하여 변경 내용을 적용합니다.
    
    보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

## SSO 구성 확인

Tableau Server를 다시 시작한 후 다른 컴퓨터의 웹 브라우저에서 URL 창에 Tableau Server 이름을 입력하여 Kerberos 구성을 테스트합니다.

![비어 있는 웹 브라우저 창의 주소 표시줄에 "http://tableau\_server"가 표시되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/saml_browser.png)

Tableau Server에 자동으로 인증되어야 합니다.