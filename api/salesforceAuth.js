class salesforceAuth {

    constructor(request) {
        this.request = request;
    }

    async getAccessToken() {
        const response = await this.request.post(`${process.env.SF_MY_DOMAIN_URL}/services/oauth2/token`,{
            form:{
                grant_type: 'client_credentials',
                client_id: process.env.SF_CLIENT_ID,
                client_secret: process.env.SF_CLIENT_SECRET
            }
        });
        const responseBody = await response.json();
        if (!response.ok()) {
            throw new Error(`Failed to get access token: ${responseBody.error_description}`);
        }
        console.log(`Access token retrieved successfully: ${responseBody.access_token}, url: ${responseBody.instance_url}`);



        return {
            accessToken: responseBody.access_token,
            instanceUrl: responseBody.instance_url
        };
    }
}
module.exports = {salesforceAuth};