<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function send(Request $request)
    {
        $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email'],
            'scope' => ['required', 'string', 'max:100'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ]);

        try {
            Mail::raw(
                "Name: {$request->input('name')}\n" .
                "Email: {$request->input('email')}\n" .
                "Category: {$request->input('scope')}\n\n" .
                $request->input('message'),
                function ($message) use ($request) {
                    $message->to('nassermaxion21@gmail.com')
                        ->replyTo($request->input('email'), $request->input('name'))
                        ->subject($request->input('scope') . ' — Portfolio Inquiry');
                }
            );

            return back()->with('success', 'Your inquiry was sent to nassermaxion21@gmail.com.');
        } catch (\Throwable $exception) {
            report($exception);

            return back()->withErrors([
                'mail' => 'The inquiry could not be sent. Please email nassermaxion21@gmail.com directly.',
            ]);
        }
    }
}
