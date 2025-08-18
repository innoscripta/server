const express = require('express');
const operationContext = require('../../../Common/sources/operationContext');
const utils = require('../../../Common/sources/utils');

const router = express.Router();
const SERVER_VERSION = 'v1.0';

/**
 * Server Version Endpoint
 * Returns the current hosted server version
 * 
 * @route GET /v1/api/innoscripta-server-version
 * @returns {string} Simple version string
 */
router.get('/innoscripta-server-version', utils.checkClientIp, async (req, res) => {
    const ctx = new operationContext.Context();
    try {
        ctx.initFromRequest(req);
        await ctx.initTenantCache();

        ctx.logger.debug('Innoscripta Server version requested');
        
        res.json({ version: SERVER_VERSION });
    } catch (err) {
        ctx.logger.error('Innoscripta server version endpoint error: %s', err.stack);
        res.status(500).json({
            success: false,
            error: {
                code: 'SERVER_VERSION_ERROR',
                message: 'Error retrieving server version'
            }
        });
    }
});

module.exports = router;