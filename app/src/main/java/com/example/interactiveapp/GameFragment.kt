package com.example.interactiveapp

import android.os.Bundle
import androidx.fragment.app.Fragment
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import androidx.navigation.findNavController
//w
class GameFragment : Fragment() {

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        val view = inflater.inflate(R.layout.fragment_game, container, false)

        view.findViewById<Button>(R.id.button3).setOnClickListener {
            it.findNavController().navigate(R.id.action_gameFragment_to_wronganswer)
        }

        view.findViewById<Button>(R.id.button4).setOnClickListener {
            it.findNavController().navigate(R.id.action_gameFragment_to_wronganswer)
        }
        view.findViewById<Button>(R.id.button5).setOnClickListener {
            it.findNavController().navigate(R.id.action_gameFragment_to_rightAnswer)
        }
        return view
    }
}
