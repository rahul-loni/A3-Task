const express = require('express');
const router = express.Router();
const {
  getAllWeblinks,
  getWeblinksByRating,
  getDotComWeblinks,
  getWeblinkById,
  createWeblink,
  updateWeblink,
  deleteWeblink,
} = require('../controllers/weblinksController');


/**
 * @api {get} /weblinks Get All Weblinks
 * @apiName GetAllWeblinks
 * @apiGroup Weblinks
 * @apiSuccess {Object[]} weblinks List of all weblinks
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [
 *       { "id": 1, "title": "Google", "url": "https://google.com", "rating": 5 },
 *       { "id": 2, "title": "OpenAI", "url": "https://openai.com", "rating": 4 }
 *     ]
 */
router.get('/', getAllWeblinks);


/**
 * @api {get} /weblinks/filter/rating Get Weblinks by Rating
 * @apiName GetWeblinksByRating
 * @apiGroup Weblinks
 * @apiQuery {Number} min Minimum rating value (e.g. ?min=4)
 * @apiSuccess {Object[]} weblinks List of weblinks matching minimum rating
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [
 *       { "id": 1, "title": "Google", "url": "https://google.com", "rating": 5 }
 *     ]
 */
router.get('/filter/rating', getWeblinksByRating);


/**
 * @api {get} /weblinks/filter/dotcom Get .com Weblinks
 * @apiName GetDotComWeblinks
 * @apiGroup Weblinks
 * @apiSuccess {Object[]} weblinks List of weblinks with .com URLs only
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [
 *       { "id": 1, "title": "Google", "url": "https://google.com", "rating": 5 },
 *       { "id": 2, "title": "OpenAI", "url": "https://openai.com", "rating": 4 }
 *     ]
 */
router.get('/filter/dotcom', getDotComWeblinks);


/**
 * @api {get} /weblinks/:id Get Specific Weblink
 * @apiName GetWeblinkById
 * @apiGroup Weblinks
 * @apiParam {Number} id Weblink unique ID
 * @apiSuccess {Number} id ID of the weblink
 * @apiSuccess {String} title Title of the weblink
 * @apiSuccess {String} url URL of the weblink
 * @apiSuccess {Number} rating Rating of the weblink
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     { "id": 1, "title": "Google", "url": "https://google.com", "rating": 5 }
 * @apiError WeblinkNotFound The id of the weblink was not found
 * @apiErrorExample {json} Error-Response:
 *     HTTP/1.1 404 Not Found
 *     { "message": "Weblink not found" }
 */
router.get('/:id', getWeblinkById);


/**
 * @api {post} /weblinks Create a New Weblink
 * @apiName CreateWeblink
 * @apiGroup Weblinks
 * @apiBody {String} title Title of the weblink
 * @apiBody {String} url URL of the weblink
 * @apiBody {Number} rating Rating from 1 to 5
 * @apiSuccess {Number} id ID of the newly created weblink
 * @apiSuccess {String} title Title of the weblink
 * @apiSuccess {String} url URL of the weblink
 * @apiSuccess {Number} rating Rating of the weblink
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 201 Created
 *     { "id": 6, "title": "Stack Overflow", "url": "https://stackoverflow.com", "rating": 5 }
 * @apiError MissingFields title, url and rating are required
 * @apiErrorExample {json} Error-Response:
 *     HTTP/1.1 400 Bad Request
 *     { "message": "title, url and rating are required" }
 */
router.post('/', createWeblink);


/**
 * @api {put} /weblinks/:id Update an Existing Weblink
 * @apiName UpdateWeblink
 * @apiGroup Weblinks
 * @apiParam {Number} id Weblink unique ID
 * @apiBody {String} [title] Updated title of the weblink
 * @apiBody {String} [url] Updated URL of the weblink
 * @apiBody {Number} [rating] Updated rating of the weblink
 * @apiSuccess {Number} id ID of the updated weblink
 * @apiSuccess {String} title Updated title
 * @apiSuccess {String} url Updated URL
 * @apiSuccess {Number} rating Updated rating
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     { "id": 1, "title": "Google Updated", "url": "https://google.com", "rating": 4 }
 * @apiError WeblinkNotFound The id of the weblink was not found
 * @apiErrorExample {json} Error-Response:
 *     HTTP/1.1 404 Not Found
 *     { "message": "Weblink not found" }
 */
router.put('/:id', updateWeblink);


/**
 * @api {delete} /weblinks/:id Delete an Existing Weblink
 * @apiName DeleteWeblink
 * @apiGroup Weblinks
 * @apiParam {Number} id Weblink unique ID
 * @apiSuccess {String} message Deletion confirmation message
 * @apiSuccess {Object} deleted The deleted weblink object
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "Deleted successfully",
 *       "deleted": { "id": 1, "title": "Google", "url": "https://google.com", "rating": 5 }
 *     }
 * @apiError WeblinkNotFound The id of the weblink was not found
 * @apiErrorExample {json} Error-Response:
 *     HTTP/1.1 404 Not Found
 *     { "message": "Weblink not found" }
 */
router.delete('/:id', deleteWeblink);


module.exports = router;
