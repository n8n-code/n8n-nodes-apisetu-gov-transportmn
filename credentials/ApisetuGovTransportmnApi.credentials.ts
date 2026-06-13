import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTransportmnApi implements ICredentialType {
        name = 'N8nDevApisetuGovTransportmnApi';

        displayName = 'Apisetu Gov Transportmn API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTransportmn/apisetu-gov-transportmn.svg', dark: 'file:../nodes/ApisetuGovTransportmn/apisetu-gov-transportmn.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/transportmn/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/transportmn/v3',
                        description: 'The base URL of your Apisetu Gov Transportmn API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
