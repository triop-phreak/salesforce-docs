---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1b7ab500c028c956bd5b06357b11a5378d5958656d36664795c78b2ce831c7e
title: 수동으로 새로 고침 작업 시작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 792f369365864a83eaa852bbee1c269b7899e6cd1280badb9290a9612ad1696b
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 수동으로 새로 고침 작업 시작

대부분의 클라우드 데이터 공급자가 호스팅하는 데이터의 추출을 Tableau Cloud에서 직접 새로 고칠 수 있습니다. 이렇게 설정한 데이터 원본에 대해 Tableau Bridge에서 새로 고침을 실행할 수 있습니다.

데이터 원본에 새로 고침 일정이 예약되어 있는 경우 수동 새로 고침을 실행해도 일정에 영향을 주지 않습니다.

## Tableau Cloud에서 새로 고침 실행

1. 데이터 원본이 게시된 Tableau Cloud 사이트에 로그인합니다.
2. 데이터 원본 페이지에서 새로 고치려는 데이터 원본 옆에 있는 추가 동작 아이콘(…)을 선택한 다음 메뉴에서 지금 추출 새로 고침을 선택합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/data_source_refresh_manual_221x707.png)
3. 지금 추출 새로 고침에서 증분 새로 고침 또는 전체 새로 고침을 클릭합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/data_source_refresh_now_617x132.png)

증분 새로 고침

이 옵션은 새 데이터만 가져와서 추출에 추가하므로 다운로드 시간이 줄어듭니다.

전체 새로 고침

이 옵션은 전체 데이터 추출을 처음부터 다시 작성하므로 오래 걸릴 수 있고 데이터베이스 비용이 증가할 수 있습니다.

**참고:** 새로 고침 일정이 예약된 데이터 원본의 경우 사이트 관리자가 작업 > 추출 새로 고침 페이지의 동작 메뉴에서 새로 고침을 시작할 수도 있습니다.

## Tableau Bridge 클라이언트에서 새로 고침 실행

Windows 시스템 트레이에서 Tableau Bridge를 열고 데이터 원본에 대해 지금 실행 아이콘(![](/tableau/current/ko-kr/online/ko-kr/Img/to_sync_runnow_icon.png))을 선택합니다.