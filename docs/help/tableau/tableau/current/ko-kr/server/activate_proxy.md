---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37d3d717ef114da1017dbf21cd95f8f988de0807758abb8ecb69ea7224c18a25
title: 정방향 프록시에서 제품 키 작업 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/ko-kr/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cb5eeb64b173d8d2b2ad437bdabb99b7eef43e9c69f8884011044ee2764d30f
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 정방향 프록시에서 제품 키 작업 구성

Tableau Server가 설치된 컴퓨터가 정방향 프록시 서버와 연결되도록 구성된 경우 이 항목의 절차를 실행하여 Tableau Server의 제품 키를 활성화하거나, 새로 고치거나, 비활성화해야 합니다.

또는 오프라인으로 제품 키를 활성화할 수 있으며, 자세한 내용은 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/activate_off.htm)를 참조하십시오.

Tableau Server 설치의 제품 키 정보에 액세스하고 구성하려면 Windows 서비스인 **Tableau Server Administrative Controller**가 '서비스 계정' 서비스 계정으로 실행되고 있어야 합니다. 정상적인 작동의 경우 이 서비스는 네트워크 서비스 시스템 계정으로 실행됩니다. 이 절차에서는 **Tableau Server Administrative Controller** 서비스를 위해 로그온하는 데 사용되는 임시 계정으로 '서비스 계정' 서비스 계정을 지정하는 방법에 대해 설명합니다. 제품 키 작업을 성공적으로 실행한 후에는 로그온 자격 증명을 다시 네트워크 서비스 시스템 계정으로 변경해야 합니다.

## 시작하기 전에

- Tableau Server의 분산 배포를 실행하는 경우 클러스터의 초기 노드에서 이 항목의 절차를 실행하십시오.
- 이 절차를 실행하려면 '서비스 계정' 서비스 계정의 이름과 암호를 알고 있어야 합니다. ['서비스 계정' 서비스 계정 변경](https://help.tableau.com/current/server/ko-kr/runas_acct.htm)를 참조하십시오.
- 정방향 프록시 구성을 검토합니다. 아래 절차는 Tableau Server가 실행되고 있는 Windows 컴퓨터에서 "인터넷 속성"을 사용하여 정방향 프록시를 설정한 조직에 대한 절차입니다. 자세한 내용은 [Tableau Server에 대한 프록시 및 부하 분산 장치 구성](https://help.tableau.com/current/server/ko-kr/proxy.htm)을 참조하십시오.

## 1단계: 프록시 구성 확인

1. Tableau Server가 설치되었거나 설치될 컴퓨터에 로그온합니다.
2. LAN 설정 대화 상자를 엽니다. Windows 시작 메뉴에서 `Internet Options`을 검색하면 이 대화 상자를 빠르게 시작할 수 있습니다. 인터넷 속성 대화 상자에서 연결 탭을 클릭하고 LAN 설정을 클릭합니다.
3. 프록시 서버에서 사용자 LAN에 프록시 서버 사용이 선택되어 있으며 프록시 서버 주소 및 포트가 지정되었는지 확인합니다.
    
    ![LAN을 구성하기 위한 옵션이 있는 대화 상자입니다.](/tableau/current/ko-kr/server/ko-kr/Img/proxy_forward_ie_lan_settings_config.png)

## 2단계: Tableau Server Administrative Controller 서비스의 로그온 계정 임시 변경

1. 위 1단계에서 확인한 동일 컴퓨터에 로그온합니다.
2. Microsoft Management Console의 서비스(로컬)를 엽니다. (Windows 시작 메뉴에서 `Services`을 검색하면 이 콘솔을 빠르게 시작할 수 있습니다.)
3. **Tableau Server Administrative Controller**를 마우스 오른쪽 단추로 클릭하고 속성을 클릭합니다. **Tableau Server Administrative Controller 속성** 페이지에서 로그온 탭을 클릭합니다.
4. 로그온 탭에서 `Network Service`를 '서비스 계정' 서비스 계정으로 변경합니다. 암호를 입력한 다음 확인을 클릭합니다.
5. Microsoft Management Console의 서비스(로컬)에서 **Tableau Server Administrative Controller**를 마우스 오른쪽 단추로 클릭한 다음 다시 시작을 클릭합니다.

## 3단계: Tableau Server 활성화 서비스의 로그온 계정 임시 변경

**참고:** 이 단계는 버전 2023.1.3 이상, 2022.3.7 이상, 2022.1.15 이상에 적용됩니다. 기존 활성화 방법을 사용하더라도 이러한 버전부터는 활성화 서비스가 설치됩니다.

1. 위 1단계에서 확인한 동일 컴퓨터에 로그온합니다.
2. Microsoft Management Console을 엽니다. (Windows 시작 메뉴에서 `Services`을 검색하면 이 콘솔을 빠르게 시작할 수 있습니다.)
3. **Tableau Server 활성화 서비스**를 마우스 오른쪽 단추로 클릭하고 속성을 클릭합니다.
4. **Tableau Server 활성화 서비스 속성** 페이지에서 로그온 탭을 클릭합니다.
5. 로그온 탭에서 `Local System account`를 '서비스 계정' 서비스 계정으로 변경합니다. 암호를 입력한 다음 확인을 클릭합니다.
6. Microsoft Management Console의 서비스(로컬)에서 **Tableau Server 활성화 서비스**를 마우스 오른쪽 단추로 클릭한 다음 다시 시작을 클릭합니다.

## 4단계: Tableau 제품 키 활성화, 새로 고침 또는 비활성화

Tableau Server Administrative Controller가 '서비스 계정' 서비스 계정에서 실행되고 있는 동안 Tableau 제품 키를 활성화, 새로 고침 또는 비활성화할 수 있습니다.

- 설치 프로세스 중에 활성화하려면 [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server/ko-kr/activate.htm)을 참조하십시오.
- 제품 키를 새로 고치려면 [제품 키의 만료 날짜 및 특성 새로 고침](https://help.tableau.com/current/server/ko-kr/license_refresh.htm)을 참조하십시오.
- 제품 키를 비활성화하려면 [tsm licenses deactivate](https://help.tableau.com/current/server/ko-kr/cli_licenses_tsm.htm#TSMDeactivate)를 참조하십시오.

## 5단계: 로그온 계정을 다시 네트워크 서비스로 되돌리기(Administrative Controller)

제품 키 작업을 완료했으면 Tableau Server Administrative Controller의 로그온 계정을 다시 `Network Service` 계정으로 변경해야 합니다.

Administrative Controller의 로그온 계정을 되돌립니다.

1. Microsoft Management Console의 서비스(로컬)를 엽니다.
2. **Tableau Server Administrative Controller**를 마우스 오른쪽 단추로 클릭하고 속성을 클릭합니다. **Tableau Server Administrative Controller 속성** 페이지에서 로그온 탭을 클릭합니다.
3. 로그온 탭에서 찾아보기 단추를 클릭합니다.
4. 사용자 선택 대화 상자에서 `Network Service`를 입력한 다음 확인을 클릭하여 이름을 확인하고 로그온 탭으로 돌아갑니다.
5. 로그온 탭에서 `Network Service` 계정의 암호를 지운 다음 확인을 클릭합니다.
6. Microsoft Management Console의 서비스(로컬)에서 **Tableau Server Administrative Controller**를 마우스 오른쪽 단추로 클릭한 다음 다시 시작을 클릭합니다.

## 6단계: 로그온 계정을 다시 로컬 시스템 계정으로 되돌리기(활성화 서비스)

Tableau Server 활성화 서비스의 로그온 계정을 변경한 경우(위의 3단계) 제품 키 작업을 완료한 후 로그온 계정을 다시 `Network Service` 계정으로 변경해야 합니다.

활성화 서비스의 로그온 계정을 되돌립니다.

1. Microsoft Management Console의 서비스(로컬)를 엽니다.
2. **Tableau Server 활성화 서비스**를 마우스 오른쪽 단추로 클릭하고 속성을 클릭합니다.
3. Tableau Server 활성화 서비스 속성 페이지에서 로그온 탭을 클릭합니다.
4. 로그온 탭에서 로컬 시스템 계정을 선택하고 확인을 클릭합니다.
5. Microsoft Management Console의 서비스(로컬)에서 **Tableau Server 활성화 서비스**를 마우스 오른쪽 단추로 클릭한 다음 다시 시작을 클릭합니다.