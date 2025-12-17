import express from "express";
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';
import dotenv from 'dotenv'
dotenv.config();

const app = express();
const port = 3001;
app.use(express.json());

const elevenlabs = new ElevenLabsClient({ apiKey: process.env.ELEVENT_LAB_KEY });

app.get("/", async (req, res) => {
    //dowload or play audio
    const audioStream = await elevenlabs.textToSpeech.convert(
        '21m00Tcm4TlvDq8ikWAM',
        {
            text: 'Hello [laughing] World !!',
            modelId: 'eleven_v3',
            outputFormat: 'mp3_44100_128',
        }
    );
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Disposition", "inline");
    // pipe stream → response
    for await (const chunk of audioStream) {
        res.write(chunk);
    }
    res.end();
});


app.get("/textToSpeech", async (req, res) => {

    res.send(req.body.modelId)
    //dowload or play audio
    // const audioStream = await elevenlabs.textToSpeech.convert(
    //     '21m00Tcm4TlvDq8ikWAM',
    //     {
    //         text: 'Hello [laughing] World !!',
    //         modelId: 'eleven_v3',
    //         outputFormat: 'mp3_44100_128',
    //     }
    // );
    // res.setHeader("Content-Type", "audio/mpeg");
    // res.setHeader("Content-Disposition", "inline");
    // // pipe stream → response
    // for await (const chunk of audioStream) {
    //     res.write(chunk);
    // }
    // res.end();
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
