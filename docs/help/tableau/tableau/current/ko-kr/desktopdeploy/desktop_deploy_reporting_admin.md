---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba7b09815537f84e81761ef9642dbab201e4a2487fa4a11de875d6582552989d
title: Tableau Desktop 라이선스 사용량 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_reporting_admin.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8af0bd09bb6a06bcafb439ae2b7c9f9c9ce4dea03abfdcb68d97b33a94dd732
description: Configure Tableau Desktop license usage reporting to send data to Tableau Server.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop 라이선스 사용량 관리

Tableau Desktop 라이선스 사용량 보고 기능을 구성하여 Tableau Desktop의 개별 인스턴스로부터 사용량 정보를 수집하고 해당 정보를 관리자가 지정한 Tableau Server 인스턴스에 보냅니다. 수집된 정보를 사용하면 조직의 Tableau Desktop 라이선스를 관리하는 데 도움이 됩니다. 서버 라이선스 사용량을 추적하는 방법에 대한 자세한 내용은 Tableau Server 도움말에서 [서버 라이선스 보기](https://help.tableau.com/current/server/ko-kr/view_licenses.htm)를 참조하십시오.

Tableau는 조직의 라이선스 및 사용량을 추적하고 관리하는 데 도움이 되는 다음과 같은 도구를 제공합니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>도구</td><td>설명</td></tr><tr><td>고객 포털</td><td><p>Tableau 웹 사이트의 <a href="http://customer.tableau.com/" target="_blank">고객 포털</a> 페이지에서 제품 키를 구매하고 관리할 수 있으며 사용자에게 할당된 제품 키의 등록 정보를 볼 수 있습니다. 조직을 대신하여 Tableau 계정을 관리하고 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 설치 패키지를 다운로드하고 Tableau 기술 지원 팀과의 현재 및 이전 상호 작용 사례를 열고 관리할 수 있습니다.</p><p>포털은 자세한 사용량 데이터를 제공하지 않지만 포털에서 사용할 수 있는 사용자 등록 레코드를 바탕으로 조직에서 Tableau를 설치한 사용자를 확인할 수 있습니다.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 보고</td><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>(버전 10.0 이상)에서는 조직에서 실행 중인 Tableau Server 인스턴스로 사용량 정보를 보고하도록 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>을 구성할 수 있습니다. 이 기능은 <span class="mc-variable Variables.IBA_lowercase variable">로그인 기반 라이선스 관리</span>를 사용하는 고객이 아닌 제품 키를 사용하는 고객만 사용할 수 있습니다.</p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 보고에서는 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>의 개별 인스턴스에서 사용량 정보를 수집하여 해당 정보를 Tableau Server에 전송합니다. 나중에 이 서버에서 관리 뷰를 사용하여 사용량을 추적하고 보고할 수 있습니다.</p><p>사용량 정보를 보고하도록 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>을 구성하면 포털에 표시되는 제품 키-등록 쌍이 조직의 활성화된 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-사용자 쌍과 일치하는지 확인할 수도 있습니다. 자세한 내용은 <a href="#enable" class="xref">Tableau Desktop 보고 활성화 및 구성</a>을 참조하십시오. 서버 라이선스 사용량을 추적하는 방법에 대한 자세한 내용은 Tableau Server 도움말에서 <a href="https://help.tableau.com/current/server/ko-kr/view_licenses.htm" target="_blank">서버 라이선스 보기</a>를 참조하십시오.</p></td></tr><tr><td>가상 데스크톱 지원</td><td><p>미리 정의된 시간이 지나면 라이선스가 자동으로 비활성화되도록 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>(버전 10.5 이상)을 구성할 수 있습니다. 이 기능은 빈번하게 재활용되어 새 활성화 요청을 유발할 수 있는 비영구 가상 데스크톱을 사용하는 조직을 지원하도록 만들어졌습니다.</p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 인스턴스에 자동 활성화 반환을 구성하는 경우 VM을 재활용하거나 컴퓨터 이미지를 다시 설치할 때 해당 VM 또는 컴퓨터의 활성화된 모든 라이선스 또는 <span class="mc-variable Variables.IBA_lowercase variable">로그인 기반 라이선스 관리</span> 임대가 미리 설정된 기간 후에 자동으로 비활성화되므로 다른 컴퓨터에서 해당 라이선스를 활성화할 수 있습니다.</p><p>가상 데스크톱 지원을 구성하는 방법에 대한 자세한 내용은 <a href="https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_license_deactivate.htm" class="xref">가상 데스크톱 지원 구성</a>을 참조하십시오.</p></td></tr><tr><td>로그인 기반 라이선스 사용량 보고서</td><td><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 또는 Tableau Server에 대한 로그인 기반 라이선스 사용량을 볼 수 있습니다. 이 보고서에는 활성화, 사용 중인 Creator 시트, 사용 중이지 않은 Creator 시트 및 Creator 시트가 마지막으로 사용된 시간이 표시됩니다. 로그인 기반 라이선스 관리를 사용하는 방법에 대한 자세한 내용은 <a href="https://help.tableau.com/current/server/ko-kr/license_lblm.htm" target="_blank">로그인 기반 라이선스 관리</a>를 참조하십시오.</p></td></tr></tbody></table>

## Tableau Desktop 보고 활성화 및 구성

Tableau Desktop 보고는 기본적으로 사용하지 않도록 설정됩니다. 기능을 사용하려면 다음을 수행해야 합니다.

1. Tableau Server에서 보고를 사용하도록 설정합니다.
2. 하나 이상의 Tableau Server 인스턴스에 보고하도록 Tableau Desktop 설치를 구성합니다.

### 1단계: Tableau Server에서 보고를 사용하도록 설정

Tableau Server TSM 관리자는 TSM 웹 인터페이스를 사용하거나 TSM CLI를 사용하여 명령줄에서 보고를 사용하도록 설정할 수 있습니다. 아래에 나열된 절차 중 하나를 사용하여 이 작업을 수행할 수만 있습니다.

#### TSM 웹 인터페이스 사용

1. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-컴퓨터-이름>:8850. 자세한 내용은 Server 도움말에서 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_tsm.htm)을 참조하십시오.
2. 구성 탭에서 알림을 클릭한 다음 이벤트를 클릭합니다.
3. **서버 상태 모니터링**에서 **Tableau Desktop 라이선스 보고 사용** 확인란을 선택합니다. 이렇게 하면 Tableau Server에서 Desktop 보고가 구성됩니다.
4. 구성 정보를 입력한 후 보류 중인 변경 내용 저장을 클릭합니다.
5. 페이지 맨 위에서 보류 중인 변경 내용을 클릭합니다.
    
    ![보류 중인 변경 내용이 있음을 나타내는 Tableau Server Manager 툴바입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/tsm-ui-pending-changes-btn.png)
6. 변경 내용 적용 후 다시 시작을 클릭합니다.

#### TSM CLI 사용

Tableau Server에서 보고를 사용하도록 설정하려면 Tableau Desktop이 보고할 각 Tableau Server 인스턴스에서 다음 `tsm` 명령을 사용합니다.

tsm configuration set -k features.DesktopReporting -v true 
tsm pending-changes apply 
tsm restart

`tsm` 사용 방법에 대한 자세한 내용은 Tableau Server 도움말에서 [tsm 명령줄 참조](https://help.tableau.com/current/server-linux/ko-kr/tsm.htm)를 참조하십시오.

### 1단계: 보고를 위한 Desktop 구성

다음 두 방법 중 하나로 라이선스 정보를 보고하도록 Tableau Desktop을 구성할 수 있습니다.

**설치 또는 재설치 도중(Windows만 해당)**

- Windows 컴퓨터에서 Tableau를 설치하는 경우 설치 프로그램 명령 속성을 사용하여 Tableau Server 인스턴스에 보고 기능을 지정하고 다른 보고 간격을 설정할 수 있습니다.
- `REPORTINGSERVER` 속성은 라이선스 보고 정보가 전송되는 하나 이상의 Tableau Server 인스턴스를 정의합니다. Tableau Server 인스턴스를 지정하려면 일반적으로 서버에 연결하는 데 사용하는 URL을 사용합니다. 포트가 기본 80 포트가 아닌 경우에는 포트를 포함시킵니다.
    
    Tableau Server가 SSL을 사용하는 경우에는 URL 앞에 `https://`를 추가하고, 그렇지 않은 경우에는 `http://`를 추가합니다.
- `SCHEDULEREPORTINTERVAL` 속성은 Tableau가 하나 이상의 서버에 보고할 때 사용하는 간격(초)을 설정합니다.

**예**

다음 명령은 Tableau Desktop을 설치하고 두 Tableau Server 인스턴스에 2시간 간격으로 보고하도록 구성합니다.

한 인스턴스(`http://mytableau`)는 기본 포트를 사용하며 SSL을 사용하지 않습니다. 다른 인스턴스(`https://mytableau02`)는 SSL 및 기본 포트 443을 사용합니다.

tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 SCHEDULEREPORTINTERVAL=7200 REPORTINGSERVER="https://mytableau02,http://mytableau"

명령줄 속성 사용에 대한 자세한 내용은 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm)를 참조하십시오.

**설치 후**

- 라이선스 정보를 전송할 하나 이상의 Tableau Server 인스턴스 주소를 사용하여 Windows 레지스트리 키(`ReportingServer`) 또는 Mac `.plist` 파일 값(`com.tableau.ReportingServer.plist`)을 추가합니다.
- 최대 6개의 서로 다른 서버로 보고 정보를 전송하도록 Tableau Desktop 인스턴스를 구성할 수 있습니다. 레지스트리 또는 .plist 파일을 편집하여 기본값과 다른 보고 간격을 지정할 수도 있습니다.
    
    자세한 내용은 이 항목에서 [설치 후 Tableau Desktop 보고 활성화](#update)를 참조하십시오.

Tableau Desktop을 설치한 후 레지스트리 또는 .plist 파일을 업데이트한 경우 변경 내용을 적용하려면 Tableau Desktop을 다시 시작해야 합니다.

## 설치 후 Tableau Desktop 보고 활성화

조직에 이미 Tableau Desktop이 배포된 경우 Desktop 보고 기능을 사용하려면 Tableau Desktop이 설치된 각 컴퓨터에서 레지스트리 키 또는 `.plist` 파일 값을 업데이트해야 합니다.

### Windows

1. Tableau Desktop을 실행하는 컴퓨터의 관리자로 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 레지스트리 편집기를 열고 `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`를 확장합니다. 그런 다음 레지스트리를 편집하여 `ReportingServer` 키를 다음과 같은 값으로 만듭니다.
    
    - **이름**: 이름이 `Server`인 문자열 값을 추가합니다.
    - **데이터**: Tableau Desktop 인스턴스가 보고 데이터를 전송할 Tableau Server 인스턴스의 URL을 하나 이상 추가합니다. 필요한 경우 프로토콜(`http` 또는 `https`)과 포트 번호를 포함시킵니다. 쉼표(,)로 여러 주소를 구분합니다. 주소는 최대 6개까지 포함할 수 있습니다. 6번째 주소 뒤의 모든 주소는 무시됩니다.
        
        예를 들어 다음 `Server` 값은 Tableau Desktop을 두 Tableau Server 인스턴스에 보고하도록 구성합니다. 첫 번째 값인 `https://mytableau02`는 SSL을 구성하고 기본 포트 443에서 수신 대기합니다. 두 번째 값인 `http://mytableau`는 SSL을 사용하지 않으며 기본 포트인 80에서 수신 대기합니다.
        
        `https://mytableau02,http://mytableau`
    - **이름**: 이름이 `ScheduleReportInterval`인 문자열 값을 추가합니다.
    - **데이터**: Tableau Desktop이 서버에 보고하는 간격(초)을 추가합니다.
        
        예를 들어 `ScheduleReportInterval` 값이 `14400`이면 Tableau Desktop이 4시간마다 보고하도록 구성됩니다.
    
    아래 그림에서는 레지스트리 편집기에 표시되는 `Server` 및 `ScheduleReportInterval` 키의 모습을 보여 줍니다.

![레지스트리 편집기의 Server 및 Schedule Report Interval 키입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/license_reporting_server.png)

4. 변경 내용이 적용되도록 Tableau를 다시 시작합니다.

### Mac

#### /Library/Preferences에서 .plist 파일 업데이트

1. `.plist` 파일을 변경하기 전에 백업을 만듭니다.
2. 다음 명령을 실행하여 `/Library/Preferences` 위치가 표시되는지 확인합니다.
    
    `defaults write com.apple.finder AppleShowAllFiles YES`
3. `/Library/Preferences`에 `com.tableau.ReportingServer.plist` 파일을 만든 다음, `Server` 키를 Tableau Desktop 인스턴스가 보고할 서버의 주소로 설정하고 `scheduleReportInterval` 키를 Tableau Desktop이 서버에 보고하는 간격(초)으로 설정합니다.
    
    **예**:
    
    `https://mytableau02` 및 `http://mytableau`의 두 서버로 4시간마다 정보를 보내도록 구성된 `.plist` 파일
    
    <?xml version="1.0" encoding="UTF-8"?>
    <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
    <plist version="1.0">
      <dict>
        <key>Server</key>
        <string>https://mytableau02,http://mytableau</string>
        <key>scheduleReportInterval</key>
        <string>14400</string>
      </dict>
    </plist>
4. 변경 내용이 적용되도록 Tableau를 다시 시작합니다.

#### 명령줄에서 .plist 파일 업데이트

1. `.plist` 파일을 변경하기 전에 백업을 만듭니다.
2. 관리자로 터미널 프롬프트를 열고 다음 명령을 사용하여 Tableau Desktop 인스턴스가 보고할 서버의 주소로 설정하고 `scheduleReportInterval` 문자열을 사용하여 Tableau Desktop이 서버에 보고하는 간격(초)을 설정합니다.
    
    **예**:
    
    `https://mytableau02` 및 `http://mytableau`의 두 서버로 4시간마다 정보를 보냅니다.
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer Server -string "https://mytableau02,http://mytableau"`
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer scheduleReportInterval -string "14400"`
    
    **중요:** 터미널에 위 예를 복사하여 붙여 넣지 마십시오. 오류를 방지할 수 있도록 직접 입력하십시오.
3. 변경 내용이 적용되도록 Tableau를 다시 시작합니다.

## Tableau Server에서 Tableau Desktop 사용량 및 만료 정보 보기

Tableau Desktop 인스턴스에서 보고를 구성하면 해당 인스턴스가 Tableau Server로 사용량 정보를 보냅니다. Tableau Server에서 보고를 사용하도록 설정한 경우 Tableau Desktop 라이선스 사용량 관리 뷰를 사용하여 라이선스 사용량 데이터를 확인할 수 있습니다.

![영구 라이선스, 평가판 라이선스, 기간 라이선스의 만료 정보가 있는 테이블입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/adminview_desktop_expiration.png)

Tableau Desktop 라이선스 사용량 관리 뷰를 사용하여 다음과 같은 질문에 대한 답을 얻을 수 있습니다.

- 조직에 설치되어 있는 라이선스의 유형
- Tableau 라이선스를 보유한 사용자
- 가장 많이 자주 사용된 라이선스와 가장 적게 사용된 라이선스
- 이미 만료되었거나 곧 만료되는 라이선스
- 조직에서 유지 관리 갱신이 예정된 때

또한 관리 뷰를 사용하여 사용량이 많은 사용자를 식별할 수 있으며 Tableau를 사용하지 않는 사용자와 추가적인 교육이 필요한 사용자를 확인할 수 있습니다.

자세한 내용은 Tableau Server 도움말에서 [Desktop 라이선스 사용량](https://help.tableau.com/current/server/ko-kr/adminview_desktop_license_usage.htm) 및 [Desktop 라이선스 만료](https://help.tableau.com/current/server/ko-kr/adminview_desktop_license_expiration.htm)를 참조하십시오.

## 로그인 기반 라이선스 사용량 보기

Tableau Cloud 또는 Tableau Server에 대한 로그인 기반 라이선스 사용량을 볼 수 있습니다. 이 보고서에는 사용자, 호스트, 사용자 역할, 제품, 버전, 활성화, 사용 중인 Creator 시트, 사용 중이지 않은 Creator 시트 및 Creator 시트가 마지막으로 사용된 시간이 표시됩니다. 지난 30일에서 최대 183일 동안의 데이터를 볼 수 있습니다.

로그인 기반 라이선스 관리 라이선스 사용량 관리 뷰를 보려면:

1. Tableau Cloud 또는 Tableau Server 탐색 패널에서 사이트 상태를 클릭합니다.
    
    ![사이트 활동을 모니터링하는 대시보드 목록이 표시되는 사이트 상태 페이지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/lblm.png)
2. 사이트 상태 페이지에서 로그인 기반 라이선스 사용량을 클릭합니다.
3. 선택 사항입니다. 보고서 화면에서 시트가 마지막으로 사용된 시간이 표시되도록 기간을 변경하고, 동작을 기준으로 필터링하고, 사용자 이름을 기준으로 필터링하고, 열을 기준으로 정렬할 수 있습니다.
    
    ![로그인 기반 라이선스 관리 사용 보고서의 예입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/lblm_usage_report.png)