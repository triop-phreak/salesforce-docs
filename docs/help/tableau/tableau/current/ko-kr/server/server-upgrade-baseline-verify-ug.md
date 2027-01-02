---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2486070e3c5b5bcfa673631869c7803849c79fbf1e08df503ddfaa7a31a92794
title: Tableau Server 업그레이드 확인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f14d99769f9569671d65749435f157ede6ec7c5eb61dbaa93fd09c18ba37eb08
description: Verify that a Tableau Server upgrade was successful.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 업그레이드 확인

이 항목의 섹션을 진행하여 서버 업그레이드가 성공했는지 여부를 확인합니다.

## Tableau Service 프로세스 확인

명령줄에서 TSM에 로그인하고 Tableau Server 프로세스의 상태를 확인하여 확인 프로세스를 시작합니다.

1. 관리자 액세스 권한이 있는 사용자로 새 명령 프롬프트를 엽니다.
    
    tsm 명령줄에 대한 자세한 내용은 [tsm CLI 사용](https://help.tableau.com/current/server/ko-kr/tsm.htm#Using)을 참조하십시오.
2. `tsm status -v.` 명령을 실행하여 모든 Tableau Server 프로세스의 상태를 확인합니다.

**TSM 명령을 실행할 때 액세스 거부 오류가 발생하면 어떻게 합니까?**

사용하는 계정이 Tableau Server를 설치하는 Windows 컴퓨터의 로컬 관리자 그룹 멤버인지 확인합니다.

## TSM 전역 설정 확인

업그레이드를 위한 준비 과정으로 TSM 웹 UI 설정의 스크린샷을 만들어야 합니다. [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_tsm.htm)하고 설정을 스크린샷과 비교합니다.

## 구독 및 일정 예약 사용

1. Tableau Server 관리자로 [Tableau Server 관리 영역에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_server_admin.htm)합니다.
2. 서버 전체 일정 페이지로 이동합니다.
    
    - 단일(기본값) 사이트만 존재하는 Tableau Server의 경우 왼쪽 패널에서 일정을 클릭합니다.
    - 둘 이상의 사이트가 있는 Tableau Server의 경우 왼쪽 패널 상단에 있는 드롭다운 메뉴에서 모든 사이트 관리를 클릭한 다음 일정을 클릭합니다.
3. 일정 페이지에서 모두 선택을 클릭합니다.
4. 동작 메뉴에서 사용을 선택한 다음 결과 프롬프트에서 사용을 클릭합니다.

## 사용자 액세스 확인

사용자 계정을 사용하여 Tableau Desktop 및 브라우저가 있는 Tableau Server에 로그인합니다.

조직 외부에서 Tableau Server를 사용할 수 있는 경우 인터넷에서 연결할 수 있는지 확인합니다.

조직에서 Tableau Server에 대한 모바일 연결을 지원하는 경우 휴대기기를 사용하여 서버에 로그인합니다.

OAuth를 사용 중이고 Tableau Desktop에서 연결할 수 없는 경우 `net.properties` 파일을 업데이트하지 않아도 되는지 확인하십시오. 자세한 내용은 [프록시 사용자 지정](https://help.tableau.com/current/server/ko-kr/server-upgrade-prepare-gather-config.htm#JREProxy)을 참조하십시오.

## 게시된 통합 문서 보기

사용자 계정을 사용하여 Tableau Server에 로그인하고 게시된 통합 문서를 탐색합니다. 통합 문서를 열어 브라우저에 표시합니다.

## 통합 문서 및 데이터 원본 게시 확인

Creator 라이선스가 있는 계정을 사용하여 데이터에 연결하고 통합 문서 및 데이터 원본을 만들어 게시하는 웹 작성 기능을 확인합니다.

- [웹에서 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/creator_connect.htm)
- [웹에서 데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasource_on_web.htm)
- [Tableau 사이트에 통합 문서 업로드](https://help.tableau.com/current/pro/desktop/ko-kr/upload.htm)

## Tableau Prep Builder 확인

조직이 Tableau Prep Builder를 실행하는 경우 데이터에 연결하고, 흐름을 열고, 다른 Prep 작업을 열 수 있는지 확인합니다. 자세한 내용은 [Tableau Prep: 데이터에 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm)을 참조하십시오.

## Tableau 개체 수 확인

업그레이드 준비의 일부로, 배포에 존재하는 프로젝트, 통합 문서, 뷰, 데이터 원본, 사용자 및 그룹의 수를 기록해야 합니다. 모든 개체가 계속 나타나는지 확인합니다.

Tableau Server 관리자로 [Tableau Server 관리 영역에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_server_admin.htm)합니다.

- 프로젝트, 통합 문서, 뷰, 데이터 원본의 수 확인
- 사용자 및 그룹의 수 확인

## API 기능 확인

조직이 Tableau API를 사용하는 콘텐츠를 배포하거나 개발한 경우 이들이 작동하는지 확인합니다.

### REST API

[시작하기 자습서: 소개 및 설치(영문)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_get_started_tutorial_intro.htm)의 샘플 cURL을 실행하여 REST API 액세스 및 인증을 확인합니다.

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

signin.xml의 내용:

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

예제 응답:

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### 호환성 테스트

다른 개발된 기능의 경우 호환성 테스트를 수행하여 업그레이드된 버전의 Tableau Server가 기존 솔루션에서 예상대로 작동하는지 확인합니다.

- 대시보드 확장 프로그램
- 내장된 Tableau를 위한 JavaScript API
- 커넥터(웹 데이터 커넥터, Tacos)

[업그레이드 후 정리](https://help.tableau.com/current/server/ko-kr/server-upgrade-baseline-post-ug-cleanup.htm)로 이동합니다.