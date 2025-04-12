class StudyTwoProcedureConfig {
    constructor() {
        this.STUDY_TWO_PROCEDURE_INDEX_TO_URL_MAPPING = {
            0: '/study_two_intro_session_one',
            1: '/study_two_intro_session_two',
            2: '/study_two_intro_session_onward',
            3: '/study_two_summary'
        };

        this.TRACKING_COOKIE_NAME = 'current_study_two_session';
    }

    getProcedureMappingConfig () {
        return  this.STUDY_TWO_PROCEDURE_INDEX_TO_URL_MAPPING;
    }

    get_tracking_cookie_name (){
        return this.TRACKING_COOKIE_NAME;
    }

}

export default StudyTwoProcedureConfig;